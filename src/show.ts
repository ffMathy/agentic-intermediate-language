// `ail show`: one way to look at the spec — the tree, one node, or what changed.
import { renderNode, renderReview, renderTree } from "./lens.ts";
import { mapSection } from "./map.ts";
import { plan } from "./plan.ts";
import type { Project } from "./project.ts";
import { prSection } from "./report.ts";
import { writePullRequest } from "./pr.ts";

export const SHOW_TARGETS = ["", "changes", "map", "checks", "pr", "<Node>"];

/** origin/main when it exists, otherwise HEAD. */
export function defaultBase(p: Project): string {
  const r = Bun.spawnSync(["git", "rev-parse", "--verify", "--quiet", "origin/main"], { cwd: p.root, stdout: "pipe", stderr: "pipe" });
  return r.exitCode === 0 ? "origin/main" : "HEAD";
}

export function show(p: Project, target = "", opts: { since?: string; at?: string; links?: boolean; pr?: number } = {}): string {
  const status = new Map(plan(p).map((e) => [e.node, e.status as string]));
  if (!target || target === "tree") return renderTree(p, status);
  if (target === "changes") return renderReview(p, opts.since ?? defaultBase(p));
  if (target === "map") return mapSection(p, opts.since ?? defaultBase(p), { at: opts.at });
  if (target === "checks") return prSection(p, { links: opts.links });
  if (target === "pr") {
    if (!opts.pr || !Number.isInteger(opts.pr)) throw new Error("show pr needs the pull request's number: `ail show pr 12`");
    return writePullRequest(p, opts.pr, opts.since ?? defaultBase(p));
  }
  const n = p.nodes.get(target);
  if (n) return renderNode(p, n, status.get(n.name));
  throw new Error(`nothing called "${target}". Show the tree (no argument), changes, map, checks, or a node: ${[...p.nodes.keys()].join(", ")}`);
}
