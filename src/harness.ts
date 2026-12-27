// The harness: what starts and drives an app for agents, and no node owns. It is
// a run spec in ail.config.json (how the app starts, its notes, its clock, its
// smoke check) and the files its `harness` globs name (launch scripts, the test
// doubles the app runs on, the window it shows in). A change to it changes no
// node: what each node does is the same. So it reaches no node's checks. Its
// own check is the run spec's `smoke` command, which drives the harness
// without a model; the lock records the harness's key once it passed, and a
// change to the harness owes that check alone. A harness with no smoke check
// is checked only by agents performing in it: a change to it owes the checks
// of every node an agent performs there, though still none of the others.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { readLock, writeLock } from "./lock.ts";
import type { Project, RunSpec } from "./project.ts";

/** The apps agents perform in for `ail build`: the app it makes, and its parts site. */
export const BUILD_APPS = ["app", "parts"] as const;

const hashOf = (parts: (string | Buffer)[]) => {
  const h = createHash("sha256");
  for (const x of parts) { h.update(x); h.update("\n\u0000\n"); }
  return h.digest("hex");
};

/** A value as JSON with its keys in order, so that a key's place in ail.config.json changes no hash. */
export function stableJson(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stableJson).join(",")}]`;
  if (v && typeof v === "object") return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stableJson((v as Record<string, unknown>)[k])}`).join(",")}}`;
  return JSON.stringify(v ?? null);
}

/** The globs of every run spec's harness, with the run spec they belong to. */
function globs(p: Project): { name: string; glob: Bun.Glob }[] {
  return Object.entries(p.config.run ?? {}).flatMap(([name, spec]) => (spec.harness ?? []).map((g) => ({ name, glob: new Bun.Glob(g) })));
}

/** Whether a file (relative to the project's root) belongs to a harness, and so reaches no node. */
export function harnessOf(p: Project): (file: string) => string[] {
  const all = globs(p);
  return (f) => [...new Set(all.filter((g) => g.glob.match(f)).map((g) => g.name))];
}

/** The project's config as node keys see it: without `run`, which is the harnesses'. */
export function configForNodes(p: Project): string {
  const file = join(p.root, "ail.config.json");
  if (!existsSync(file)) return "\u0000absent";
  try {
    const { run: _run, ...rest } = JSON.parse(readFileSync(file, "utf8"));
    return stableJson(rest);
  } catch { return readFileSync(file, "utf8"); }
}

/** The project's files, committed or not, without ignored ones: null outside a git repository. */
function projectFiles(p: Project): string[] | null {
  const r = Bun.spawnSync(["git", "ls-files", "--cached", "--others", "--exclude-standard", "--", "."], { cwd: p.root, stdout: "pipe", stderr: "pipe" });
  if (r.exitCode !== 0) return null;
  return [...new Set(r.stdout.toString().split("\n").filter(Boolean))].filter((f) => existsSync(join(p.root, f))).sort();
}

/**
 * Each run spec's key: the spec itself and the contents of the files its `harness` names. Null outside a git
 * repository.
 */
export function harnessKeys(p: Project, files: string[] | null = projectFiles(p)): Map<string, string> | null {
  if (!files) return null;
  const of = harnessOf(p);
  const keys = new Map<string, string>();
  for (const [name, spec] of Object.entries(p.config.run ?? {})) {
    const mine = files.filter((f) => of(f).includes(name)).flatMap((f) => {
      const abs = join(p.root, f);
      return [f, existsSync(abs) && statSync(abs).isFile() ? readFileSync(abs) : "\u0000absent"];
    });
    keys.set(name, hashOf(["ail-harness-v1", stableJson(spec), ...mine]));
  }
  return keys;
}

/** Whether a run spec checks its harness with a smoke check of its own. */
export const smoked = (spec: RunSpec | undefined) => !!spec?.smoke?.trim();

/** A harness whose smoke check hasn't passed for what it is now. */
export interface OwedHarness { app: string; why: "never checked" | "changed since its smoke check passed" }

/** The harnesses with a smoke check that hasn't passed for what they are now. */
export function owedHarness(p: Project, keys: Map<string, string> | null = harnessKeys(p)): OwedHarness[] {
  if (!keys) return [];
  const passed = readLock(p).harness ?? {};
  return [...keys].filter(([name, key]) => smoked(p.config.run?.[name]) && passed[name] !== key)
    .map(([app]) => ({ app, why: passed[app] ? "changed since its smoke check passed" : "never checked" }));
}

/** The owed harnesses as lines, with how to check them. */
export function formatOwedHarness(owed: OwedHarness[]): string {
  if (!owed.length) return "";
  return [
    `! harness  ${owed.length} harness(es) changed since their smoke check last passed; \`ail build\` runs it, with no model`,
    ...owed.map((o) => `    run.${o.app}: ${o.why}`),
  ].join("\n");
}

/** Record that run[name]'s smoke check passed for the harness as it is now. */
export function recordHarness(p: Project, name: string, key: string): void {
  const lock = readLock(p);
  if (lock.harness?.[name] === key) return;
  lock.harness = { ...(lock.harness ?? {}), [name]: key };
  writeLock(p, lock);
}

/** Run a run spec's smoke check against the app, started and ready, with `env` (the app's, and its DISPLAY). */
export function runSmoke(p: Project, spec: RunSpec, env: Record<string, string>, log: (s: string) => void = () => {}): { ok: boolean; output: string } {
  if (!smoked(spec)) return { ok: true, output: "" };
  log(`smoke check of the harness: ${spec.smoke}`);
  const r = Bun.spawnSync(["sh", "-c", spec.smoke!], {
    cwd: resolve(p.root, spec.cwd ?? "."), env: { ...process.env, ...env }, stdout: "pipe", stderr: "pipe",
    timeout: (spec.smokeTimeout ?? 600) * 1000,
  });
  const output = (r.stdout.toString() + r.stderr.toString()).trim().split("\n").slice(-20).join("\n");
  return { ok: r.exitCode === 0, output: r.exitCode === null ? `timed out after ${spec.smokeTimeout ?? 600}s\n${output}` : output };
}
