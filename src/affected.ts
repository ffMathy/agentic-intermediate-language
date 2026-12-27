// What a change affects: the nodes whose checks need to run again, and the
// only ones a pull request's checks show (the same nodes checked.ts runs). A
// node is affected when its meaning changed in the spec (a `why` alone is
// intent, and changes nothing), when a target setting, token value or term it
// uses changed, when one of its own files changed (its generated code, its
// checks), or when the contract of a node it uses changed. What it uses counts
// by its contract alone (encapsulation): a change to how a node works reaches
// no node above it, but for those an agent verifies, in the whole running
// app: they are affected by any change to what they use, directly or not. A file that belongs to no one node (the config, the package manifest,
// the page) can reach anything, so it affects every node. Code written by hand
// belongs to the nodes whose `sources` name it, the spec module to the nodes
// whose code imports it, and a project's documentation (its README, licence,
// changelog) reaches no node. Nor does the harness that starts and drives the app
// for agents (harness.ts): the config's `run` and the files its `harness` globs
// name. Its smoke check runs again instead, or, for a harness without one, the
// checks of the nodes an agent performs in it.
import { basename, dirname, posix, relative } from "node:path";
import { behaviourOf, contractOf } from "./hash.ts";
import { checkInputs } from "./inputs.ts";
import { changedNodes } from "./lens.ts";
import { lockPath } from "./lock.ts";
import type { AilNode } from "./parse.ts";
import { agentVerified, dependencies, modulePath, specModulePath, type Project } from "./project.ts";
import { isShotFile, legacyShotsDir } from "./shots.ts";
import { importSpecifier } from "./context.ts";
import { derivedCheckFile } from "./verify.ts";
import { replayOf } from "./replay-path.ts";
import { ownFiles } from "./parts.ts";
import { existsSync, readFileSync } from "node:fs";
import { BUILD_APPS, harnessOf, smoked, stableJson } from "./harness.ts";

export interface Affected {
  since: string;
  /** Every affected node, in tree order. */
  nodes: string[];
  /** Why the change reaches everything, when it does: the files no one node owns. */
  everything?: string[];
  /** The run specs (`run.<name>`) whose harness changed: their smoke check runs again. */
  harness?: string[];
}

/**
 * What changed in ail.config.json since `ref`: whether anything outside `run` did (which reaches every node), and
 * which run specs did.
 */
function configChange(p: Project, ref: string): { outside: boolean; apps: string[] } {
  const shown = Bun.spawnSync(["git", "show", `${ref}:./ail.config.json`], { cwd: p.root, stdout: "pipe", stderr: "pipe" });
  const now = (() => { try { return JSON.parse(readFileSync(`${p.root}/ail.config.json`, "utf8")); } catch { return null; } })();
  let before: Record<string, unknown> | null = null;
  if (shown.exitCode === 0) { try { before = JSON.parse(shown.stdout.toString()); } catch { before = null; } }
  if (!before || !now) return { outside: true, apps: [] };
  const { run: runBefore = {}, ...restBefore } = before as { run?: Record<string, unknown> };
  const { run: runNow = {}, ...restNow } = now as { run?: Record<string, unknown> };
  const apps = [...new Set([...Object.keys(runBefore), ...Object.keys(runNow)])].filter((k) => stableJson(runBefore[k]) !== stableJson(runNow[k]));
  return { outside: stableJson(restBefore) !== stableJson(restNow), apps };
}

/** Files of the project that differ from `ref`, committed or not (untracked ones included), relative to its root. */
export function changedFiles(p: Project, ref: string): string[] {
  const run = (...args: string[]) => {
    const r = Bun.spawnSync(["git", ...args], { cwd: p.root, stdout: "pipe", stderr: "pipe" });
    if (r.exitCode !== 0) throw new Error(`git ${args.join(" ")}: ${r.stderr.toString().trim()}`);
    return r.stdout.toString().split("\n").filter(Boolean);
  };
  return [...new Set([...run("diff", "--name-only", "--relative", ref, "--", "."), ...run("ls-files", "--others", "--exclude-standard", "--", ".")])];
}

/**
 * The files a node's `sources` names, relative to the project's root: the code written by hand that its claims came
 * from. A path is read from the root, or else from the node's folder. A bare file name after a path on the same line
 * sits in that path's folder (`src/a/One.cs, Two.cs` names `src/a/Two.cs`). Whether each exists is left to the caller:
 * a name that is no file simply never matches one.
 */
export function sourceFiles(n: AilNode): string[] {
  const section = n.sections.find((s) => s.key === "sources");
  if (!section) return [];
  const out = new Set<string>();
  for (const line of [section.inline, ...section.body]) {
    let dir: string | null = null;
    for (const raw of line.match(/[\w.\-/\\]+\.[A-Za-z0-9]+/g) ?? []) {
      const token = raw.split("\\").join("/").replace(/^\.\//, "").replace(/\.+$/, "");
      if (!/\.[A-Za-z0-9]+$/.test(token) || /^\w+:\/\//.test(token)) continue;
      if (token.includes("/")) {
        dir = posix.dirname(token);
        out.add(posix.normalize(token));
        if (n.dir) out.add(posix.normalize(posix.join(n.dir, token)));
      } else if (dir) out.add(posix.normalize(posix.join(dir, token)));
    }
  }
  return [...out];
}

/**
 * Every file that belongs to particular nodes, relative to the project's root, with the nodes it belongs to: a node's
 * own files (its generated code, its derived check, its end-to-end check) and the code its `sources` names. A change
 * to one reaches those nodes only (and the nodes that use them).
 */
export function nodeFiles(p: Project): Map<string, string[]> {
  const owners = new Map<string, string[]>();
  const own = (file: string | null | undefined, node: string) => {
    if (!file) return;
    const rel = relative(p.root, file.startsWith("/") ? file : `${p.root}/${file}`).split("\\").join("/");
    const list = owners.get(rel) ?? owners.set(rel, []).get(rel)!;
    if (!list.includes(node)) list.push(node);
  };
  const sm = specModulePath(p);
  for (const n of p.ordered) {
    for (const f of ownFiles(p, n)) own(f, n.name);
    // The spec module (glue, written from the spec files) belongs to the nodes whose code imports it.
    if (sm && importsSpecModule(p, modulePath(p, n), sm)) own(sm, n.name);
    own(derivedCheckFile(p, n).file, n.name);
    // A replay is the node's own, once there is one: before, nothing of it reaches the node's key.
    const replay = replayOf(p, n)?.path;
    if (replay && existsSync(`${p.root}/${replay}`)) own(replay, n.name);
    for (const f of sourceFiles(n)) own(f, n.name);
  }
  return owners;
}

/** Does the code at `path` import the spec module? */
function importsSpecModule(p: Project, path: string | null, sm: string): boolean {
  if (!path || !existsSync(`${p.root}/${path}`)) return false;
  const code = readFileSync(`${p.root}/${path}`, "utf8");
  return code.includes(`"${importSpecifier(path, sm)}"`) || code.includes(`'${importSpecifier(path, sm)}'`);
}

/** The glue a build writes from the spec that no node's code is built from: the tokens' CSS, the spec module's types. */
function specGlue(p: Project): string[] {
  const sm = specModulePath(p), css = p.target?.settings["tokens-css"];
  return [...(css ? [css] : []), ...(sm ? [posix.join(dirname(sm), "assets.d.ts")] : [])].map((f) => posix.normalize(f));
}

/** A project's documentation, by its conventional names: no app reads it, so a change to it reaches no node. */
const DOCS = /^(readme|changelog|changes|history|license|licence|copying|notice|authors|contributors|contributing|code_of_conduct|security|support|agents|claude)(\.[a-z0-9]+)?$/i;

/**
 * Files that reach no node: what a build writes from what is already covered (the spec, the lock, the screenshots,
 * the tokens' CSS, which each node's key covers by the values of the tokens it uses, ail's own scratch space), and the
 * project's documentation.
 */
export function reachesNoNode(p: Project): (file: string) => boolean {
  const lock = relative(p.root, lockPath(p)).split("\\").join("/");
  const legacy = relative(p.root, legacyShotsDir(p)).split("\\").join("/") + "/";
  const glue = new Set(specGlue(p));
  return (f) => f.endsWith(".ail.md") || f === lock || glue.has(f) || isShotFile(p, f) || f.startsWith(legacy) || f.startsWith(".ail/") || f.includes("node_modules/") || DOCS.test(basename(f));
}

export function affectedNodes(p: Project, since: string): Affected {
  const { changed, added, before, shared } = changedNodes(p, since);
  const direct = new Set(added);
  for (const name of changed) if (behaviourOf(before.get(name)!) !== behaviourOf(p.nodes.get(name)!)) direct.add(name);
  // A target setting, token value or term a node uses changed.
  for (const n of p.ordered) if (!direct.has(n.name) && before.has(n.name) && checkInputs(p, n, shared) !== checkInputs(p, n)) direct.add(n.name);
  const ignored = reachesNoNode(p);
  const owners = nodeFiles(p);
  const harnessFile = harnessOf(p);
  const everything: string[] = [];
  const harness = new Set<string>();
  for (const f of changedFiles(p, since)) {
    if (ignored(f)) continue;
    const ns = owners.get(f);
    if (ns) { for (const n of ns) direct.add(n); continue; }
    const of = harnessFile(f);
    if (of.length) { for (const h of of) harness.add(h); continue; }
    if (f === "ail.config.json") {
      const c = configChange(p, since);
      for (const h of c.apps) harness.add(h);
      if (!c.outside) continue;
    }
    everything.push(f);
  }
  const changedHarness = harness.size ? { harness: [...harness].sort() } : {};
  if (everything.length) return { since, nodes: p.ordered.map((n) => n.name), everything, ...changedHarness };
  // A harness with no smoke check is checked by the agents that perform in it.
  if ([...harness].some((h) => (BUILD_APPS as readonly string[]).includes(h) && !smoked(p.config.run?.[h])))
    for (const n of p.ordered) if (agentVerified(n)) direct.add(n.name);
  const all = new Set(direct);
  // A changed contract reaches the nodes that use it; nothing above them, since their own contracts stand.
  const contracts = changed.filter((name) => contractOf(before.get(name)!) !== contractOf(p.nodes.get(name)!));
  for (const n of p.ordered) if (n.uses.some((u) => contracts.includes(u))) all.add(n.name);
  // An agent performs a node's scenarios in the whole app: anything it uses, directly or not, reaches it.
  for (const n of p.ordered) if (agentVerified(n) && [...dependencies(p, n.name)].some((d) => all.has(d))) all.add(n.name);
  return { since, nodes: p.ordered.filter((n) => all.has(n.name)).map((n) => n.name), ...changedHarness };
}

/** One line on what a build's checks cover. */
export function formatAffected(a: Affected): string {
  const harness = a.harness?.length ? `\n· harness  ${a.harness.map((h) => `run.${h}`).join(", ")} changed since ${a.since}: no node's checks, but its smoke check (or, without one, the nodes an agent performs in it)` : "";
  return formatReach(a) + harness;
}

function formatReach(a: Affected): string {
  if (a.everything) return `· checks  everything: since ${a.since}, ${a.everything.slice(0, 3).join(", ")}${a.everything.length > 3 ? ` and ${a.everything.length - 3} more` : ""} changed, which no one node owns`;
  if (!a.nodes.length) return `· checks  none needed: nothing changed since ${a.since} reaches a node`;
  return `· checks  only what changed since ${a.since} reaches: ${a.nodes.length} node(s)`;
}
