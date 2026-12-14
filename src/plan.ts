// `ail plan`: which nodes are fresh, stale, missing or drifted.
import { compileHash, conventionsHash, earlierCompileHashes, earlierSpecHashes, intentHash, intentHashV1, specHash } from "./hash.ts";
import { fileHash, readLock, writeLock, type LockEntry } from "./lock.ts";
import type { AilNode } from "./parse.ts";
import { isCompilable, modulePath, topoByUses, type Project } from "./project.ts";

/**
 * Is an adopted node still built by the existing app? By default it is until
 * its compile hash changes, so changing the target to a new technology
 * rebuilds the whole app. A project that moves node by node
 * (`"migrate": "node-by-node"`) keeps it adopted until its own spec changes,
 * whatever the target says: the target's conventions are for generated code.
 */
export const adoptedFresh = (p: Project, n: AilNode, e: LockEntry | undefined): boolean =>
  !!e?.adopted && (builtFrom(p, n, e.hash) || (p.config.migrate === "node-by-node" && !!e.spec && (e.spec === specHash(p, n) || earlierSpecHashes(p, n).includes(e.spec))));

/** Was a node built from its spec as it is now? Its recorded hash is its compile hash, or what an earlier ail recorded for it. */
export const builtFrom = (p: Project, n: AilNode, hash: string): boolean => hash === compileHash(p, n) || earlierCompileHashes(p, n).includes(hash);

/**
 * Bring the lock written by an earlier ail up to date: a node recorded with its earlier compile hash was built from
 * its spec as it is now, so its entry takes its new hash instead of the node being compiled again. Each node built
 * without a record of its intent gets one. Records of screenshots and look verdicts by build, from before an agent
 * verified nodes (their `checked` entry says when they last held), are dropped. Returns the nodes brought up to date.
 */
export function upgradeLock(p: Project): string[] {
  const lock = readLock(p);
  const upgraded: string[] = [];
  let wrote = false;
  for (const [name, e] of Object.entries(lock.nodes)) {
    const n = p.nodes.get(name);
    if (!n) continue;
    const hash = compileHash(p, n);
    if (e.hash !== hash && earlierCompileHashes(p, n).includes(e.hash)) {
      e.hash = hash;
      upgraded.push(name);
      wrote = true;
    }
    if (e.adopted && e.spec && e.spec !== specHash(p, n) && earlierSpecHashes(p, n).includes(e.spec)) { e.spec = specHash(p, n); wrote = true; }
    // An intent an earlier ail recorded, for the intent as it is now: brought up to date, not reported as changed.
    if (e.intent && e.intent === intentHashV1(p, n) && e.hash === hash) { e.intent = intentHash(p, n); wrote = true; }
    if (!e.intent && e.hash === hash) { e.intent = intentHash(p, n); wrote = true; }
    if (!e.adopted && !e.conventions && e.hash === hash) { e.conventions = conventionsHash(p, n); wrote = true; }
  }
  for (const e of Object.values(lock.nodes) as (LockEntry & { shots?: string; look?: string })[]) {
    if ("shots" in e || "look" in e) { delete e.shots; delete e.look; wrote = true; }
  }
  if ("hand" in lock) { delete (lock as { hand?: unknown }).hand; wrote = true; }
  if (wrote) writeLock(p, lock);
  return upgraded;
}

/**
 * Nodes not rebuilt though the intent above them (a `why`, theirs or an ancestor's) changed since they were built. A
 * `why` is for tie-breaking: the code still does what the spec says, so it stands; `ail build <Node> --force`
 * rebuilds one with its new intent. Each is reported once: its new intent is recorded.
 */
export function intentChanged(p: Project): string[] {
  const lock = readLock(p);
  const out: string[] = [];
  for (const [name, e] of Object.entries(lock.nodes)) {
    const n = p.nodes.get(name);
    if (!n || e.adopted || !e.intent || e.hash !== compileHash(p, n)) continue;
    const now = intentHash(p, n);
    if (e.intent !== now) { e.intent = now; out.push(name); }
  }
  if (out.length) writeLock(p, lock);
  return p.ordered.filter((n) => out.includes(n.name)).map((n) => n.name);
}

export type Status = "fresh" | "stale" | "missing" | "drifted" | "orphaned";
export interface PlanEntry { node: string; status: Status; hash: string; path: string; reason: string }

export function plan(p: Project): PlanEntry[] {
  const lock = readLock(p);
  const orphaned: PlanEntry[] = Object.entries(lock.nodes)
    .filter(([name]) => { const n = p.nodes.get(name); return !n || !isCompilable(p, n); })
    .map(([name, e]) => ({ node: name, status: "orphaned" as const, hash: e.hash, path: Object.keys(e.files).join(", "), reason: "node no longer in the IL; `ail build` removes its output" }));
  return [...orphaned, ...topoByUses(p, p.ordered.filter((n) => isCompilable(p, n))).map((n) => {
    const hash = compileHash(p, n);
    const path = modulePath(p, n)!;
    const entry = lock.nodes[n.name];
    // Adopted: the existing app is this node's build, until its spec changes; then ail builds it.
    if (entry?.adopted) return adoptedFresh(p, n, entry)
      ? { node: n.name, status: "fresh" as const, hash, path, reason: "built by the existing app (adopted)" }
      : { node: n.name, status: "stale" as const, hash, path, reason: "its spec changed since it was adopted; ail build compiles it" };
    const actual = fileHash(p, path);
    if (entry && !entry.files[path]) return { node: n.name, status: "stale" as const, hash, path, reason: `moved from ${Object.keys(entry.files).join(", ")}` };
    if (!entry || actual === null) return { node: n.name, status: "missing" as const, hash, path, reason: entry ? "file deleted" : "never compiled" };
    if (entry.files[path] !== actual) return { node: n.name, status: "drifted" as const, hash, path, reason: "generated file was edited by hand" };
    if (entry.hash !== hash && earlierCompileHashes(p, n).includes(entry.hash)) return { node: n.name, status: "fresh" as const, hash, path, reason: "built by an earlier ail; ail build brings its lock entry up to date" };
    if (entry.hash !== hash) return { node: n.name, status: "stale" as const, hash, path, reason: "its spec, a dependency's contract, or a target setting, token or term it uses changed" };
    return { node: n.name, status: "fresh" as const, hash, path, reason: "" };
  })];
}

export function formatPlan(entries: PlanEntry[]): string {
  const icon = { fresh: "✓", stale: "~", missing: "+", drifted: "!", orphaned: "-" };
  const lines = entries.map((e) => `${icon[e.status]} ${e.node.padEnd(20)} ${e.status.padEnd(8)} ${e.hash.slice(0, 12)}  ${e.path}${e.reason ? "  (" + e.reason + ")" : ""}`);
  const todo = entries.filter((e) => e.status !== "fresh").length;
  lines.push(`\n${todo} node(s) need compiling, ${entries.length - todo} fresh`);
  return lines.join("\n");
}
