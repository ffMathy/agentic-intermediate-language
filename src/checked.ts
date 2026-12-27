// Checks run only when something they test changed. Each node has a key: a hash
// of its spec (with the contracts of what it uses, and the target settings,
// token values and terms it uses), of its own files (its code, its derived
// check, the hand-written code its `sources` names), and
// of every file of the project that no node owns (the config, the manifests,
// app code no node names): those can reach anything. What it uses counts by its
// contract only (encapsulation): that contract is proven by its own checks, so
// a change to how it works runs its checks, not those of every node above it.
// A node an agent verifies is the exception: the agent performs its scenarios
// in the whole running app, so its key also holds the keys of the nodes it
// uses, directly or not. The project's documentation reaches nothing, and nor does the harness
// that starts and drives the app for agents (harness.ts): the config's `run` and the files its
// `harness` globs name. Its smoke check proves it; without one, a change to it reaches the nodes
// an agent performs in it, and only those. When a node's checks
// pass, the build records its key in the lock, with the names of the tests that
// passed; a later build runs that node's checks again only once its key differs.
// The lock is committed, so a clone, a teammate and CI agree on what is checked.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { nodeFiles, reachesNoNode } from "./affected.ts";
import { checkSpecHash, specHash, specHashV2 } from "./hash.ts";
import { lockPath, readLock, writeLock, type Lock } from "./lock.ts";
import type { AilNode } from "./parse.ts";
import { agentVerified, dependencies, type Project } from "./project.ts";
import { BUILD_APPS, configForNodes, harnessKeys, harnessOf, smoked } from "./harness.ts";

/** A platform (\`process.platform\`) as people name it: the one this runs on unless given. */
export const platformName = (platform: string = process.platform) =>
  ({ win32: "Windows", darwin: "macOS", linux: "Linux", freebsd: "FreeBSD" } as Record<string, string>)[platform] ?? platform;

/** What a node's last passing checks were: the key they passed at, and the tests that passed. */
export interface CheckedEntry {
  key: string;
  /** The tests that passed, by name: its examples' and derived check's, or the scenarios an agent performed. */
  tests?: string[];
  /**
   * The scenarios no machine it was performed on could perform, and what each needs (perform.ts): still owed. It is
   * performed again on a platform not in `on`, and a scenario that holds anywhere at this key counts as passed.
   */
  elsewhere?: { test: string; needs: string }[];
  /** The platforms (`process.platform`) an agent performed it on at this key, once some scenario was left elsewhere. */
  on?: string[];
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
  // A file deleted but not yet committed is still in the index: it is gone, so it counts for nothing, as after the commit.
  return [...new Set(r.stdout.toString().split("\n").filter(Boolean))].filter((f) => existsSync(join(p.root, f))).sort();
}

const contents = (p: Project, rel: string): Buffer | string => {
  const f = join(p.root, rel);
  return existsSync(f) && statSync(f).isFile() ? readFileSync(f) : "\u0000absent";
};

/**
 * Every node's key, or null when there is no way to know what changed (not a git repository): then every check runs,
 * and none is recorded. `beforeHarness` keys them as an ail before the harness did (harness files and the config's
 * `run` reaching every node), to recognise what it recorded.
 */
export function checkKeys(p: Project, spec: (p: Project, n: AilNode) => string = specHash, beforeHarness = false): Map<string, string> | null {
  const files = projectFiles(p);
  if (!files) return null;
  const owned = nodeFiles(p);
  const ignored = reachesNoNode(p);
  const harness = harnessOf(p);
  const shared: (string | Buffer)[] = ["ail-checked-v2"];
  for (const f of files) {
    if (owned.has(f) || ignored(f)) continue;
    if (beforeHarness) { shared.push(f, contents(p, f)); continue; }
    if (harness(f).length) continue;
    shared.push(f, f === "ail.config.json" ? configForNodes(p) : contents(p, f));
  }
  const everything = hashOf(shared);
  // A harness with no smoke check is checked only by the agents that perform in it: it reaches their nodes' keys.
  const unsmoked = beforeHarness ? [] : [...(harnessKeys(p, files) ?? [])]
    .filter(([name]) => (BUILD_APPS as readonly string[]).includes(name) && !smoked(p.config.run?.[name])).map(([name, k]) => `harness:${name}=${k}`);
  const own = new Map<string, string[]>();
  for (const [f, nodes] of owned) if (!ignored(f)) for (const node of nodes) (own.get(node) ?? own.set(node, []).get(node)!).push(f);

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
    const deps = agentVerified(n) ? [...[...dependencies(p, name)].sort().map((u) => `${u}=${keyOf(u)}`), ...unsmoked] : [];
    const key = hashOf([everything, checkSpecHash(p, n, spec), ...mine, ...deps]);
    visiting.delete(name);
    keys.set(name, key);
    return key;
  };
  for (const n of p.ordered) keyOf(n.name);
  return keys;
}

/**
 * The nodes whose checks must run: those whose key differs from the one their checks last passed at, and those with
 * scenarios still owed that this platform has not tried yet: another machine may be able to perform them.
 */
export function changedSinceChecked(keys: Map<string, string>, lock: Lock, platform: string = process.platform): string[] {
  return [...keys].filter(([node, key]) => {
    const e = lock.checked?.[node];
    return e?.key !== key || (!!e.elsewhere?.length && !(e.on ?? []).includes(platform));
  }).map(([node]) => node);
}

/**
 * A node's new entry, from what its checks proved on this platform and its entry before: at the same key, what held
 * on another platform still counts, and a scenario owed before is no longer owed once one platform performed it.
 */
export function mergeChecked(before: CheckedEntry | undefined, now: CheckedEntry, platform: string = process.platform): CheckedEntry {
  const same = before?.key === now.key;
  const tests = [...new Set([...(now.tests ?? []), ...(same ? before!.tests ?? [] : [])])];
  const owed = (now.elsewhere ?? []).filter((e) => !tests.includes(e.test));
  const on = owed.length ? [...new Set([...(same ? before!.on ?? [] : []), platform])].sort() : [];
  return { key: now.key, ...(tests.length ? { tests } : {}), ...(owed.length ? { elsewhere: owed, on } : {}) };
}

/**
 * Each node's key as earlier ails computed it, computed only when asked for: the reasons and level counting as
 * behaviour, and the harness reaching every node.
 */
export function earlierKeys(p: Project): () => Map<string, string>[] {
  let maps: Map<string, string>[] | undefined;
  return () => maps ??= [checkKeys(p, specHashV2), checkKeys(p, specHash, true), checkKeys(p, specHashV2, true)].filter((m): m is Map<string, string> => !!m);
}

/** Whether `recorded` is `node`'s key as an earlier ail computed it. */
const earlierKey = (earlier: () => Map<string, string>[], node: string, recorded: string | undefined) =>
  recorded !== undefined && earlier().some((m) => m.get(node) === recorded);

/**
 * Bring the keys an earlier ail recorded for checks that passed up to date: a node whose recorded key is its key as an
 * earlier ail computed it (the reasons and level counted as behaviour then) passed for what it is now. Upgrading ail
 * runs no check again. Returns the nodes brought up to date.
 */
export function upgradeChecked(p: Project, keys: Map<string, string>): string[] {
  const lock = readLock(p);
  const checked = lock.checked;
  if (!checked) return [];
  const stale = [...keys].filter(([node, key]) => checked[node] && checked[node]!.key !== key);
  if (!stale.length) return [];
  const earlier = earlierKeys(p);
  const upgraded = stale.filter(([node]) => earlierKey(earlier, node, checked[node]!.key));
  for (const [node, key] of upgraded) checked[node]!.key = key;
  if (upgraded.length) writeLock(p, lock);
  return upgraded.map(([node]) => node);
}

/** A node whose checks have not passed for what it is now. */
export interface Owed { node: string; why: "never checked" | "changed since its checks passed" }

/**
 * The nodes whose checks are owed: never passed, or not for what the node is now (its spec, code, checks, or what it
 * reaches changed since). Reads only: a key an earlier ail recorded counts as current, as `upgradeChecked` makes it.
 * Scenarios left for another platform are not owed here: they are listed with the lock's `elsewhere`.
 */
export function owedChecks(p: Project, keys: Map<string, string> | null = checkKeys(p)): Owed[] | null {
  if (!keys) return null;
  const checked = readLock(p).checked ?? {};
  const earlier = earlierKeys(p);
  const owed: Owed[] = [];
  for (const [node, key] of keys) {
    const e = checked[node];
    if (!e) { owed.push({ node, why: "never checked" }); continue; }
    if (e.key === key) continue;
    if (!earlierKey(earlier, node, e.key)) owed.push({ node, why: "changed since its checks passed" });
  }
  return owed;
}

/**
 * The nodes this change checked: their checks pass now, for what they are now, where the lock at `ref` held no pass
 * for what they are now (they changed since, or their checks were owed there). A build for the change reports them
 * though the change may not reach them: checking a node again changes only the lock and its screenshots, which no
 * node owns. Read from the two locks, so it holds across builds: a branch checked over several builds reports every
 * node it checked, and never one whose pass the lock doesn't hold. Empty when `ref` is not a commit.
 */
export function recheckedSince(p: Project, ref: string, keys: Map<string, string> | null = checkKeys(p)): string[] {
  if (!keys) return [];
  const verify = Bun.spawnSync(["git", "rev-parse", "--verify", "--quiet", `${ref}^{commit}`], { cwd: p.root, stdout: "pipe", stderr: "pipe" });
  if (verify.exitCode !== 0) return [];
  const rel = relative(p.root, lockPath(p)).split("\\").join("/");
  const shown = Bun.spawnSync(["git", "show", `${ref}:./${rel}`], { cwd: p.root, stdout: "pipe", stderr: "pipe" });
  let base: Lock["checked"] = {};
  if (shown.exitCode === 0) { try { base = (JSON.parse(shown.stdout.toString()) as Lock).checked ?? {}; } catch { base = {}; } }
  const now = readLock(p).checked ?? {};
  const earlier = earlierKeys(p);
  const out: string[] = [];
  for (const [node, key] of keys) {
    const e = now[node];
    if (!e) continue;
    const current = (k: string | undefined) => k !== undefined && (k === key || earlierKey(earlier, node, k));
    if (!current(e.key)) continue;
    if (!current(base?.[node]?.key)) out.push(node);
  }
  return out;
}

/** The owed nodes as lines, with how to run them. */
export function formatOwedChecks(owed: Owed[], { outside = false } = {}): string {
  if (!owed.length) return "";
  return [
    `! owed     ${owed.length} node(s)${outside ? " outside what this change affects" : ""} have checks that haven't passed for what they are now; \`ail build\`${outside ? " without --since" : ""} runs them`,
    ...owed.map((o) => `    ${o.node}: ${o.why}`),
  ].join("\n");
}
