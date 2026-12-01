// What a change affects: the nodes whose checks need to run again, and the
// only ones a pull request's checks show. A node is affected when its meaning
// changed in the spec, when one of its own files changed (its generated code,
// its checks), or when it uses an affected node, directly or not. A change
// that belongs to no one node (the root's target or tokens, the config, the
// package manifest, the page) can reach anything, so it affects every node.
// Code written by hand belongs to the nodes whose `sources` name it, and a
// project's documentation (its README, licence, changelog) reaches no node.
import { basename, posix, relative } from "node:path";
import { e2eCheckPath } from "./adopt.ts";
import { changedNodes } from "./lens.ts";
import { lockPath } from "./lock.ts";
import type { AilNode } from "./parse.ts";
import { dependants, modulePath, type Project } from "./project.ts";
import { isShotFile, legacyShotsDir } from "./shots.ts";
import { derivedCheckFile } from "./verify.ts";

export interface Affected {
  since: string;
  /** Every affected node, in tree order. */
  nodes: string[];
  /** Why the change reaches everything, when it does: the files no one node owns. */
  everything?: string[];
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
  for (const n of p.ordered) {
    own(modulePath(p, n), n.name);
    own(derivedCheckFile(p, n).file, n.name);
    own(e2eCheckPath(p, n), n.name);
    for (const f of sourceFiles(n)) own(f, n.name);
  }
  return owners;
}

/** A project's documentation, by its conventional names: no app reads it, so a change to it reaches no node. */
const DOCS = /^(readme|changelog|changes|history|license|licence|copying|notice|authors|contributors|contributing|code_of_conduct|security|support|agents|claude)(\.[a-z0-9]+)?$/i;

/**
 * Files that reach no node: what a build writes from what is already covered (the spec, the lock, the screenshots,
 * ail's own scratch space), and the project's documentation.
 */
export function reachesNoNode(p: Project): (file: string) => boolean {
  const lock = relative(p.root, lockPath(p)).split("\\").join("/");
  const legacy = relative(p.root, legacyShotsDir(p)).split("\\").join("/") + "/";
  return (f) => f.endsWith(".ail.md") || f === lock || isShotFile(p, f) || f.startsWith(legacy) || f.startsWith(".ail/") || f.includes("node_modules/") || DOCS.test(basename(f));
}

export function affectedNodes(p: Project, since: string): Affected {
  const { changed, added } = changedNodes(p, since);
  const direct = new Set([...changed, ...added]);
  const ignored = reachesNoNode(p);
  const owners = nodeFiles(p);
  const everything: string[] = [];
  for (const f of changedFiles(p, since)) {
    if (ignored(f)) continue;
    const ns = owners.get(f);
    if (ns) for (const n of ns) direct.add(n); else everything.push(f);
  }
  // The root holds the target and the tokens every node is built with.
  const root = p.ordered.find((n) => n.kind === "system");
  if (root && changed.includes(root.name)) everything.push(`${root.name} (the target and tokens every node is built with)`);
  if (everything.length) return { since, nodes: p.ordered.map((n) => n.name), everything };
  const all = new Set(direct);
  for (const d of direct) for (const u of dependants(p, d)) all.add(u.name);
  return { since, nodes: p.ordered.filter((n) => all.has(n.name)).map((n) => n.name) };
}

/** One line on what a build's checks cover. */
export function formatAffected(a: Affected): string {
  if (a.everything) return `· checks  everything: since ${a.since}, ${a.everything.slice(0, 3).join(", ")}${a.everything.length > 3 ? ` and ${a.everything.length - 3} more` : ""} changed, which no one node owns`;
  if (!a.nodes.length) return `· checks  none needed: nothing changed since ${a.since} reaches a node`;
  return `· checks  only what changed since ${a.since} reaches: ${a.nodes.length} node(s)`;
}
