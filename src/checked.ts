// Checks run only when something they test changed. Each node has a key: a hash
// of its spec (with the contracts of what it uses, and the target settings,
// token values and terms it uses), of its own files (its code, its derived
// check, its end-to-end check, the hand-written code its `sources` names), and
// of every file of the project that no node owns (the config, the manifests,
// app code no node names): those can reach anything. What it uses counts by its
// contract only (encapsulation): that contract is proven by its own checks, so
// a change to how it works runs its checks, not those of every node above it.
// A node with an end-to-end check is the exception: that check runs the whole
// app, so its key also holds the keys of the nodes it uses, directly or not. The project's documentation reaches nothing. When a node's checks
// pass, the build records its key in the lock, with the names of the tests that
// passed; a later build runs that node's checks again only once its key differs.
// The lock is committed, so a clone, a teammate and CI agree on what is checked.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { nodeFiles, reachesNoNode } from "./affected.ts";
import { checkSpecHash } from "./hash.ts";
import { e2eCheckPath } from "./tests.ts";
import type { Lock } from "./lock.ts";
import type { AilNode } from "./parse.ts";
import { dependencies, type Project } from "./project.ts";

/** What a node's last passing checks were: the key they passed at, and the tests that passed. */
export interface CheckedEntry {
  key: string;
  /** The tests of its own check (unit or derived), by name. */
  tests?: string[];
  /** The tests of its end-to-end check, by name. */
  e2e?: string[];
}

const hashOf = (parts: (string | Buffer)[]) => {
  const h = createHash("sha256");
  for (const x of parts) { h.update(x); h.update("\n\u0000\n"); }
  return h.digest("hex");
};

/** The project's files, committed or not, without ignored ones: null outside a git repository. */
function projectFiles(p: Project): string[] | null {
  const r = Bun.spawnSync(["git", "ls-files", "--cached", "--others", "--exclude-standard", "--", "."], { cwd: p.root, stdout: "pipe", stderr: "pipe" });
  if (r.exitCode !== 0) return null;
  return [...new Set(r.stdout.toString().split("\n").filter(Boolean))].sort();
}

const contents = (p: Project, rel: string): Buffer | string => {
  const f = join(p.root, rel);
  // A file deleted but not yet staged is still listed: it counts as absent.
  return existsSync(f) && statSync(f).isFile() ? readFileSync(f) : "\u0000absent";
};

/**
 * Every node's key, or null when there is no way to know what changed (not a git repository): then every check runs,
 * and none is recorded.
 */
export function checkKeys(p: Project): Map<string, string> | null {
  const files = projectFiles(p);
  if (!files) return null;
  const owned = nodeFiles(p);
  const ignored = reachesNoNode(p);
  const shared: (string | Buffer)[] = ["ail-checked-v2"];
  for (const f of files) if (!owned.has(f) && !ignored(f)) shared.push(f, contents(p, f));
  const everything = hashOf(shared);
  const own = new Map<string, string[]>();
  for (const [f, nodes] of owned) if (!ignored(f)) for (const node of nodes) (own.get(node) ?? own.set(node, []).get(node)!).push(f);

  const e2e = (n: AilNode) => existsSync(e2eCheckPath(p, n));
  const keys = new Map<string, string>();
  const visiting = new Set<string>();
  const keyOf = (name: string): string => {
    const done = keys.get(name);
    if (done) return done;
    const n = p.nodes.get(name);
    if (!n) return "missing";
    // A cycle of uses is a lint error; its nodes are keyed without each other.
    if (visiting.has(name)) return "cycle";
    visiting.add(name);
    const mine = (own.get(name) ?? []).sort().flatMap((f) => [f, contents(p, f)]);
    const deps = e2e(n) ? [...dependencies(p, name)].sort().map((u) => `${u}=${keyOf(u)}`) : [];
    const key = hashOf([everything, checkSpecHash(p, n), ...mine, ...deps]);
    visiting.delete(name);
    keys.set(name, key);
    return key;
  };
  for (const n of p.ordered) keyOf(n.name);
  return keys;
}

/** The nodes whose checks must run: those whose key differs from the one their checks last passed at. */
export function changedSinceChecked(keys: Map<string, string>, lock: Lock): string[] {
  return [...keys].filter(([node, key]) => lock.checked?.[node]?.key !== key).map(([node]) => node);
}
