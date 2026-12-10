// `ail show map`: the nodes a change touches and how they connect, as a
// section for a pull request's description. A diff shows each spec file on its
// own; this shows where each changed node sits in the tree, what it uses, who
// uses it, and how far a contract change reaches, every node linked to its
// file at the commit under review.
import { join } from "node:path";
import { contractOf } from "./hash.ts";
import { changedNodes } from "./lens.ts";
import { levelLabel, type AilNode } from "./parse.ts";
import { ancestors, dependants, type Project } from "./project.ts";
import { git, githubLink, projectKey, upsertSection } from "./report.ts";

/** A Mermaid id that can never be one of its keywords (end, graph, class, …). */
const id = (name: string) => `n_${name}`;

const MARK = { added: "＋", changed: "✎" } as const;

export interface MapOptions {
  /** Link each node's file at this commit (default: HEAD, when origin is on GitHub). */
  at?: string;
  /** Link each node's file with this instead (tests). null: no links. */
  link?: ((file: string) => string) | null;
}

/** The map as Markdown: a contract-change callout, a Mermaid graph and a table, one row per changed node. */
export function renderMap(p: Project, ref: string, opts: MapOptions = {}): string {
  const { changed, added, removed, before } = changedNodes(p, ref);
  const touched = [...changed, ...added];
  if (!touched.length && !removed.length) return `No node's meaning changed since \`${ref}\`.\n`;

  const sha = opts.at ?? git(p.root, "rev-parse", "HEAD");
  const link = opts.link !== undefined ? opts.link : sha ? githubLink(p, sha, false) : null;
  const name = (n: AilNode) => (link ? `[${n.name}](${link(join(p.root, n.file))})` : `\`${n.name}\``);
  const names = (ns: AilNode[]) => ns.map(name).join(", ") || "–";
  const mark = (n: string) => (added.includes(n) ? MARK.added : changed.includes(n) ? MARK.changed : "");
  const users = (n: string) => p.ordered.filter((u) => u.uses.includes(n));
  const nodes = touched.map((t) => p.nodes.get(t)!);

  const out: string[] = [];

  // What a contract change reaches is what a reviewer is likeliest to miss: it isn't in the diff.
  for (const n of nodes) {
    const old = before.get(n.name);
    if (!old || contractOf(old) === contractOf(n)) continue;
    const reach = dependants(p, n.name);
    if (reach.length) out.push(`> [!WARNING]\n> **${n.name}'s contract changed.** It reaches ${names(reach)}: check that each still holds.`, "");
  }

  // The graph: each changed node, its ancestors, what it uses and what uses it.
  const shown = new Set<string>();
  for (const n of nodes) {
    for (const a of ancestors(p, n.name)) shown.add(a.name);
    shown.add(n.name);
    for (const u of n.uses) if (p.nodes.has(u)) shown.add(u);
    for (const u of users(n.name)) shown.add(u.name);
  }
  const ordered = p.ordered.filter((n) => shown.has(n.name));
  const lines = ["```mermaid", "flowchart TD"];
  for (const n of ordered) lines.push(`  ${id(n.name)}["${[mark(n.name), n.name].filter(Boolean).join(" ")}<br/>${n.kind} · ${levelLabel(n.level ?? "system")}"]`);
  for (const n of ordered) {
    const parent = p.parent.get(n.name);
    if (parent && shown.has(parent)) lines.push(`  ${id(parent)} --> ${id(n.name)}`);
  }
  const uses = new Set<string>();
  for (const n of nodes) {
    for (const u of n.uses) if (shown.has(u)) uses.add(`  ${id(n.name)} -.-> ${id(u)}`);
    for (const u of users(n.name)) uses.add(`  ${id(u.name)} -.-> ${id(n.name)}`);
  }
  lines.push(...uses);
  lines.push(
    "  classDef added fill:#dcfce7,stroke:#15803d,color:#14532d,stroke-width:2px",
    "  classDef changed fill:#fef3c7,stroke:#b45309,color:#78350f,stroke-width:2px",
  );
  if (added.length) lines.push(`  class ${added.map(id).join(",")} added`);
  if (changed.length) lines.push(`  class ${changed.map(id).join(",")} changed`);
  lines.push("```");
  out.push(...lines, "", `${MARK.added} added · ${MARK.changed} changed · solid line: part of · dotted line: uses`, "");

  // The table: where each node is (its path from the root, itself last), and what it connects to, every name a link.
  out.push("| | Node | Level | Uses | Used by |", "|---|---|---|---|---|");
  for (const n of nodes) {
    const old = before.get(n.name);
    const moved = old && old.file !== n.file ? `<br/><small>moved from \`${old.file}\`</small>` : "";
    const path = ancestors(p, n.name);
    const uses = n.uses.map((u) => p.nodes.get(u)).filter((u): u is AilNode => !!u);
    out.push(`| ${mark(n.name)} | ${[...path, n].map(name).join(" → ")}${moved} | ${levelLabel(n.level ?? "system")} | ${names(uses)} | ${names(users(n.name))} |`);
  }
  if (removed.length) {
    out.push("", `**Removed:** ${removed.map((r) => {
      const users = p.ordered.filter((u) => u.uses.includes(r) || u.children.includes(r));
      return `\`${r}\` (was \`${before.get(r)!.file}\`${users.length ? `; still named by ${names(users)}` : ""})`;
    }).join(", ")}`);
  }
  return out.join("\n").trimEnd() + "\n";
}

/**
 * A section for a description, cut short to fit GitHub's limit alongside the rest. The graph is always drawn in
 * full, every node in it: only what follows it (the table) is cut.
 */
export function mapSectionFor(project: string, map: string, max = 20000): string {
  let text = `### AIL node map · \`${project}\`\n\n${map.trim()}`;
  if (text.length > max) {
    const start = text.indexOf("```mermaid");
    const graphEnd = start < 0 ? 0 : text.indexOf("\n```", start + 3) + 4;
    // Cut at the end of the last whole line that fits, but never inside the graph.
    const kept = max > graphEnd ? text.slice(0, max).replace(/\n[^\n]*$/, "") : text.slice(0, graphEnd);
    text = (kept.length > graphEnd ? kept : text.slice(0, graphEnd)) + "\n\n_Cut short; `ail show map` has all of it._";
  }
  return text;
}

/**
 * The map as a section for a pull request's description, between its markers. Lines starting with `!` come first
 * when its links would not resolve (not on GitHub, uncommitted spec changes, a commit not pushed yet).
 */
export function mapSection(p: Project, ref: string, opts: MapOptions = {}): string {
  const notes: string[] = [];
  const head = opts.at ?? git(p.root, "rev-parse", "HEAD");
  if (opts.link === undefined) {
    if (!head) notes.push("not a git repository, so nodes are not linked");
    else if (!githubLink(p, head)) notes.push("origin is not on GitHub, so nodes are not linked");
    else {
      if (git(p.root, "status", "--porcelain", "--", ".")?.split("\n").some((l) => l.endsWith(".ail.md"))) notes.push("the spec has uncommitted changes: commit them, push, and run this again, so the map shows what is pushed");
      else if (!opts.at && !git(p.root, "branch", "-r", "--contains", head)) notes.push(`commit ${head.slice(0, 12)} is not pushed yet: push it, or its links won't open`);
    }
  }
  const key = projectKey(p);
  const section = upsertSection("", key, mapSectionFor(key, renderMap(p, ref, { ...opts, at: head ?? undefined })), "map").trim();
  return (notes.length ? notes.map((n) => `! ${n}`).join("\n") + "\n\n" : "") + section + "\n";
}
