// The parts site. A part is a node an agent verifies whose `binds` lists
// `props`: a piece other nodes set up (a button, a layout, a code block). The
// app shows parts only as its pages happen to use them, so a part's scenarios
// ("Given a Stack with a, b and c") can't be set up through the app. They are
// performed on the parts site instead: a separate app, started as the config's
// `run.parts` says, that shows each part alone, one page per scenario, at
//
//   <the parts site's URL>/<the part's spec folder>/<the scenario's slug>
//
// e.g. /ui/stack/children-keep-their-order. Nothing here depends on a stack:
// the compiler writes each part's stage (the target's `path.stage`) along with
// its code, and the root's parts entry (the target's `path.parts`) along with
// the app's entry, in whatever language the target names. The project gives
// the command that serves it.
import type { AilNode } from "./parse.ts";
import { agentVerified, expandPath, isExisting, modulePath, type Project } from "./project.ts";
import { slugOf } from "./shots.ts";
import { tasksOf } from "./perform.ts";

/** Whether a node is a part: an agent verifies it, and it takes props, so its scenarios are performed on the parts site. */
export function isPart(n: AilNode): boolean {
  return agentVerified(n) && n.sections.some((s) => s.key === "binds" && [s.inline, ...s.body].some((l) => /^\s*props\b/.test(l ?? "")));
}

/** Where a part's stage is written, per the target's `path.stage`, or null. */
export function stagePath(p: Project, n: AilNode): string | null {
  const tpl = p.target?.settings["path.stage"];
  return tpl && isPart(n) && !isExisting(n) ? expandPath(tpl, n) : null;
}

/** Where the parts site's entry is written, per the target's `path.parts`: the root writes it, beside the app's entry. */
export function partsEntryPath(p: Project, n: AilNode): string | null {
  const tpl = p.target?.settings["path.parts"];
  return tpl && n.kind === "system" && !p.parent.has(n.name) && !isExisting(n) ? expandPath(tpl, n) : null;
}

/** A page of the parts site: where it is, and which scenario of which part it sets up. */
export interface PartPage { node: string; task: string; path: string }

/** The pages of one part: one per scenario (and `verify` item), at /<its spec folder>/<the scenario's slug>. */
export function partPages(n: AilNode): PartPage[] {
  const base = n.dir ? `/${n.dir}` : `/${slugOf(n.name)}`;
  const seen = new Map<string, number>();
  return tasksOf(n).map((t) => {
    const slug = slugOf(t.title), k = (seen.get(slug) ?? 0) + 1;
    seen.set(slug, k);
    return { node: n.name, task: t.title, path: `${base}/${k > 1 ? `${slug}-${k}` : slug}` };
  });
}

/** Every part the parts site shows, with its stage and pages, in spec order. */
export function siteParts(p: Project): { node: AilNode; stage: string; pages: PartPage[] }[] {
  return p.ordered.flatMap((n) => {
    const stage = stagePath(p, n);
    return stage ? [{ node: n, stage, pages: partPages(n) }] : [];
  });
}

/** The files a node's compile writes: its module, and its stage (a part) or the parts site's entry (the root). */
export function ownFiles(p: Project, n: AilNode): string[] {
  const path = modulePath(p, n);
  if (!path) return [];
  return [path, stagePath(p, n), partsEntryPath(p, n)].filter((f): f is string => !!f);
}
