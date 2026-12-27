// `ail.lock.json`: which compile hash produced which files. Committed to git.
// No timestamps or machine-specific data, so the lock itself is deterministic.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { sha256 } from "./hash.ts";
import type { Project } from "./project.ts";
import type { CheckedEntry } from "./checked.ts";

export interface LockEntry {
  hash: string;
  files: Record<string, string>;
  by?: string;
  /** Built by the existing app, not by ail: recorded by `ail adopt` once the spec was proven on it. No generated files. */
  adopted?: boolean;
  /** For an adopted node: the hash of its spec alone, without the target (hash.ts, specHash). */
  spec?: string;
  /** The intent (the `why`s, its own and above it) it was built with: a change rebuilds nothing, and is reported once (hash.ts, intentHash). */
  intent?: string;
  /** The conventions (target settings and tokens it uses) it was built with: while they stand, a rebuild may edit its code (hash.ts, conventionsHash). */
  conventions?: string;
}
export interface Lock {
  version: 1; nodes: Record<string, LockEntry>; glue: Record<string, string>;
  /** Each node's last passing checks (checked.ts): its checks run again only once what they test changed. */
  checked?: Record<string, CheckedEntry>;
  /** Each harness's key when its smoke check last passed (harness.ts): it runs again only once the harness changed. */
  harness?: Record<string, string>;
}

export const lockPath = (p: Project) => join(p.root, p.config.lockFile ?? "ail.lock.json");

export function readLock(p: Project): Lock {
  const f = lockPath(p);
  if (!existsSync(f)) return { version: 1, nodes: {}, glue: {} };
  return JSON.parse(readFileSync(f, "utf8"));
}

export function writeLock(p: Project, lock: Lock) {
  const sorted: Lock = {
    version: 1,
    nodes: Object.fromEntries(Object.entries(lock.nodes).sort(([a], [b]) => a.localeCompare(b))),
    glue: Object.fromEntries(Object.entries(lock.glue).sort(([a], [b]) => a.localeCompare(b))),
    ...(lock.checked && Object.keys(lock.checked).length ? { checked: Object.fromEntries(Object.entries(lock.checked).sort(([a], [b]) => a.localeCompare(b))) } : {}),
    ...(lock.harness && Object.keys(lock.harness).length ? { harness: Object.fromEntries(Object.entries(lock.harness).sort(([a], [b]) => a.localeCompare(b))) } : {}),
  };
  writeFileSync(lockPath(p), JSON.stringify(sorted, null, 2) + "\n");
}

export function fileHash(p: Project, rel: string): string | null {
  const f = join(p.root, rel);
  return existsSync(f) ? sha256(readFileSync(f, "utf8")) : null;
}
