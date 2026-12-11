// `ail adopt`: prove that a spec describes a running app.
//
// Bringing an existing app under AIL means writing its spec from what people
// say (the why), what the app does (the what) and what the code decides (the
// how). No test code is written for it: an agent performs the scenarios of
// every node with a look, every flow and the root in the existing app, started
// as the config's `run` says (agent.ts). Once they all hold, the spec
// describes the app; every later build has an agent perform them again in the
// app ail builds, to prove it behaves the same.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { compileHash, specHash } from "./hash.ts";
import { adoptedFresh } from "./plan.ts";
import { getProvider, resolveModels, modelUnavailable } from "./providers/index.ts";
import { agentVerified, isCompilable, SHOTS, type Project } from "./project.ts";
import { lockPath, readLock, writeLock } from "./lock.ts";
import { runSpecName } from "./run.ts";
import { verifyByAgent } from "./agent.ts";
import type { TestResult } from "./verify.ts";

export { runSpecName, startApp, runEnv } from "./run.ts";

export interface AdoptResult { node: string; status: "pass" | "fail" | "stopped"; detail: string; tests?: TestResult[] }

export interface AdoptReport { ok: boolean; app: string; results: AdoptResult[]; error?: string; review?: { file: string; missing: string[] }; recorded?: string[]; runApp?: boolean }

/**
 * Once the existing app is proven to be the build, it is also the app `ail build` makes: record run.app as a copy of
 * run.legacy when there is none, so every later build has an agent perform the scenarios in it. Moving to
 * another technology later means changing the target and pointing run.app at the new app. True when it wrote one.
 */
export function recordRunApp(p: Project): boolean {
  const run = p.config.run;
  if (!run?.legacy || run.app) return false;
  const file = join(p.root, "ail.config.json");
  const raw = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
  raw.run = { ...(raw.run ?? {}), app: structuredClone(run.legacy) };
  writeFileSync(file, JSON.stringify(raw, null, 2) + "\n");
  p.config.run = { ...run, app: structuredClone(run.legacy) };
  return true;
}

/**
 * Record each compilable node that isn't built yet (or was adopted from an
 * older spec) as built by the existing app, at its current compile hash.
 */
export function recordAdopted(p: Project, names: string[] = []): string[] {
  const lock = readLock(p);
  const done: string[] = [];
  let backfilled = false;
  for (const n of p.ordered.filter((x) => isCompilable(p, x) && (!names.length || names.includes(x.name)))) {
    const e = lock.nodes[n.name];
    const hash = compileHash(p, n);
    if (e && !e.adopted) continue; // built by ail: leave it
    // Still adopted at this spec: only fill in the spec hash of a lock written before it was kept.
    if (e?.adopted && e.hash === hash) { if (!e.spec) { e.spec = specHash(p, n); backfilled = true; } continue; }
    if (adoptedFresh(p, n, e)) continue;
    lock.nodes[n.name] = { hash, spec: specHash(p, n), files: {}, by: "adopted", adopted: true };
    done.push(n.name);
  }
  if (done.length || backfilled) writeLock(p, lock);
  return done;
}

/**
 * Start the app named in run (by default run.legacy while adopting, else run.app; a model works out how when the
 * config doesn't say, and it is saved there), have an agent perform the
 * scenarios of every node it verifies (or those of `names`) in it, and stop it. With `record`, once all hold, every
 * node is recorded as built by that app.
 */
export async function adopt(p: Project, opts: {
  app?: string; names?: string[]; log?: (s: string) => void; suggestReview?: boolean;
  /** Record every node as built by this (legacy) app once its spec is proven: `ail adopt` does. */
  record?: boolean;
  models?: string[]; jobs?: number;
} = {}): Promise<AdoptReport> {
  // Adopting is the moment to set up review: suggest keeping generated code out of PR diffs.
  const review = opts.suggestReview ? reviewAttributes(p) : undefined;
  const name = runSpecName(p, opts.app);
  const label = `run.${name}`;
  const names = opts.names ?? [];
  const nodes = p.ordered.filter((n) => agentVerified(n) && (!names.length || names.includes(n.name)));
  // No scenario among them for an agent to perform: nothing to prove in the app, so record them as they are.
  if (!nodes.length) return { ok: true, app: label, results: [], review, recorded: opts.record ? recordAdopted(p, names) : [] };
  const model = resolveModels(opts.models ?? [], p.config.models)[0]!;
  const noModel = modelUnavailable(model);
  if (noModel) return { ok: false, app: label, results: [], review, error: `an agent performs the scenarios, and there is no model here: ${noModel}` };
  const run = await verifyByAgent(p, nodes, { app: name, provider: getProvider(model), jobs: opts.jobs, log: opts.log });
  if (run.error) return { ok: false, app: label, results: [], review, error: run.error };
  const results: AdoptResult[] = nodes.map((n) => {
    const v = run.verdicts.get(n.name)!;
    const stop = run.stops.get(n.name);
    return { node: n.name, status: stop ? "stopped" : v.ok ? "pass" : "fail", detail: v.detail, tests: v.tests };
  });
  const ok = results.every((r) => r.status === "pass");
  // Proven on the existing app: record every node as built by it, so the first ail build has nothing to redo.
  const recorded = ok && opts.record ? recordAdopted(p, names) : [];
  const runApp = ok && !!opts.record && recordRunApp(p);
  return { ok, app: label, results, review, recorded, runApp };
}

/**
 * The .gitattributes lines that keep this project's generated code, lock file
 * and proof screenshots out of pull request diffs (they stay committed; GitHub
 * collapses them), minus those
 * the repository already has. Paths are relative to the repository's root.
 */
export function reviewAttributes(p: Project): { file: string; missing: string[] } {
  const top = Bun.spawnSync(["git", "rev-parse", "--show-toplevel"], { cwd: p.root, stdout: "pipe", stderr: "pipe" });
  const root = top.exitCode === 0 ? top.stdout.toString().trim() : p.root;
  const prefix = relative(root, p.root).split("\\").join("/");
  const at = (rel: string) => (prefix ? `${prefix}/${rel}` : rel);
  const globs = (p.target?.settings["generated"] ?? "").split(/[\s,]+/).filter(Boolean);
  // Everything a build writes in each node's shots/ too (the screenshots, shots.json), but the README.md of each scenario:
  // that stays in the diff beside the spec, and tells what the screens show.
  const spec = relative(p.root, p.specRoot).split("\\").join("/");
  const shots = `${spec ? `${spec}/` : ""}**/${SHOTS}/**`;
  const wanted = [
    ...[...globs, relative(p.root, lockPath(p)).split("\\").join("/"), shots].map((g) => `${at(g)} linguist-generated=true`),
    `${at(`${shots}/README.md`)} -linguist-generated`,
  ];
  const file = join(root, ".gitattributes");
  // Ask git whether a path each pattern covers is marked as the line marks it already: any pattern that does counts.
  const marked = (line: string) => {
    const [pattern, attr] = line.split(" ") as [string, string];
    const sample = pattern.replace(/\*\*$/, "a/x.png").replace(/\*\*/g, "a/b").replace(/\*/g, "x");
    const r = Bun.spawnSync(["git", "check-attr", "linguist-generated", "--", sample], { cwd: root, stdout: "pipe", stderr: "pipe" });
    const value = /: linguist-generated: (\S+)\s*$/.exec(r.stdout.toString())?.[1];
    return r.exitCode === 0 && (attr.startsWith("-") ? value === "unset" || value === "false" || value === "unspecified" : value === "true" || value === "set");
  };
  return { file, missing: wanted.filter((w) => !marked(w)) };
}

/** The suggestion, when lines are missing; empty otherwise. */
export function formatReview(review: { file: string; missing: string[] }): string {
  if (!review.missing.length) return "";
  return `    · so pull request diffs show the spec and each scenario's README.md, while generated code, the lock file and the proof screenshots stay committed but collapsed, add to ${review.file}:\n${review.missing.map((l) => `        ${l}`).join("\n")}`;
}

export function formatAdopt(r: AdoptReport): string {
  const icon = { pass: "✓", fail: "✗", stopped: "?" };
  const lines = r.error
    ? [`✗ app      ${r.error}`]
    : [`${r.ok ? "✓" : "✗"} app      ${r.results.filter((x) => x.status === "pass").length} of ${r.results.length} node(s) behave as their spec says, performed by an agent in the app (${r.app})`];
  for (const x of r.results.filter((y) => y.status !== "pass")) lines.push(`    ${icon[x.status]} ${x.node} ${x.status}: ${x.detail.split("\n").join("\n      ")}`);
  if (r.runApp) lines.push("    ✓ recorded run.app in ail.config.json as a copy of run.legacy: the existing app is what ail build makes, so every build has an agent perform the scenarios in it");
  if (r.recorded?.length) lines.push(`    ✓ recorded ${r.recorded.length} node(s) as built by the existing app in the lock file, so ail build only builds what changes from now on`);
  if (r.review) { const tip = formatReview(r.review); if (tip) lines.push(tip); }
  return lines.join("\n");
}
