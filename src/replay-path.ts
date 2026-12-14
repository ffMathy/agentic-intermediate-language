// Where a node's replay lives and how it runs (replay.ts): apart, since which files a node owns needs it (affected.ts).
import { join, relative } from "node:path";
import type { AilNode } from "./parse.ts";
import { expandPath, kebab, type Project } from "./project.ts";
import { checksDir, foreignChecks } from "./verify.ts";

/** Where a node's replay lives and how it runs (null: with bun), or null when this target has none. */
export function replayOf(p: Project, n: AilNode): { path: string; run: string | null } | null {
  const s = p.target?.settings ?? {};
  if (s["replay.path"] && s["replay.run"]) return { path: expandPath(s["replay.path"], n), run: expandPath(s["replay.run"], n) };
  // A TypeScript target runs its replays with bun, beside its checks; another names where and how.
  if (foreignChecks(p)) return null;
  return { path: relative(p.root, join(checksDir(p), n.dir, `${kebab(n.name)}.replay.test.ts`)), run: null };
}
