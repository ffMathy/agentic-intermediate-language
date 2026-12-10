// What a node is built with, of what the whole project shares: the target's
// settings, the design tokens and the glossary. Each node is built with only
// the parts it uses, so a change to one token, one term or one setting
// rebuilds (and checks again) only the nodes that use it, not the whole tree.
//
// Using is read from the text the node's compile context shows, but for the
// `why`s: its own spec and its dependencies' contracts. A `why` gives intent,
// and changing it rebuilds nothing (hash.ts). Reading too much
// only costs a rebuild; so a name is matched generously (a term also matches
// its plurals, a token family names every token in it).
import { PROVENANCE, type AilNode, type Term } from "./parse.ts";
import type { Project, Target } from "./project.ts";
import { isPart } from "./parts.ts";

/** What every node of a project shares: the parts of its spec that belong to no one node. */
export interface Shared { target: Target | null; tokens: Record<string, string>; glossary: Term[] }

/** A dependency as its dependants see it: its header, `what` and `binds`, never `how`. */
export function whatOnly(n: AilNode): string {
  const header = n.raw[0]!;
  const visible = n.sections.filter((s) => s.key === "what" || s.key === "binds");
  return [header, ...(visible.length ? visible.flatMap((s) => s.raw) : ["  ; (no public contract)"])].join("\n");
}

/** What of the spec a node is built from: its own spec but its `why`, and the contracts of what it uses. */
export function visibleText(p: Project, n: AilNode): string {
  const deps = n.uses.map((u) => p.nodes.get(u)).filter(Boolean) as AilNode[];
  const own = [n.raw[0]!, ...n.sections.filter((s) => s.key !== "why" && !PROVENANCE.has(s.key)).flatMap((s) => s.raw)];
  return [...own, ...deps.map(whatOnly)].join("\n");
}

/** The design tokens a text names, in catalog order: by full name, or by a family (`color.player` names `color.player.x`). */
export function tokensIn(text: string, tokens: Record<string, string>): string[] {
  const named = new Set(text.match(/\b[a-z][a-z0-9]*(?:\.[a-z0-9]+)+/g) ?? []);
  return Object.keys(tokens).filter((t) => named.has(t) || [...named].some((x) => t.startsWith(x + ".")));
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const mentions = (text: string, term: string) =>
  new RegExp(`(^|[^\\p{L}\\p{N}])${term.trim().split(/\s+/).map(escape).join("\\s+")}`, "iu").test(text);

/** The glossary terms a text uses, and the terms those terms' definitions use, in glossary order. */
export function termsIn(text: string, glossary: Term[]): Term[] {
  const used = new Set<Term>();
  let reading = [text];
  while (reading.length) {
    const found = glossary.filter((t) => !used.has(t) && reading.some((x) => mentions(x, t.term)));
    for (const t of found) used.add(t);
    reading = found.flatMap((t) => [t.plain, t.formal]);
  }
  return glossary.filter((t) => used.has(t));
}

/**
 * The target settings a node is compiled with. Left out: how checks are written and run (`checks.*`), where each kind
 * of node is written (`path.*`: the context names the node's own file and its dependencies' as such), which paths are
 * generated (`generated`: for the hooks, not the code) and, for a node that names no token, where the tokens' CSS is.
 */
export function compileSettings(s: Shared, n: AilNode, usesTokens: boolean): [string, string][] {
  const t = s.target;
  if (!t) return [];
  return t.order
    .filter((k) => !k.startsWith("checks.") && !k.startsWith("path.") && k !== "generated" && (usesTokens || k !== "tokens-css"))
    // How a stage and the parts site are written concerns the parts and the root that write them, and no other node.
    .filter((k) => (k !== "stage" || isPart(n)) && (k !== "parts" || n.kind === "system"))
    .map((k) => [k, t.settings[k]!]);
}

/** What of the shared spec one node is compiled with: the settings, the tokens and the terms it uses. */
export interface Inputs {
  settings: [string, string][];
  /** The tokens it names. With a `tokens-css`, code reaches them as CSS variables, so their names are all it is built from. */
  tokens: [string, string | null][];
  terms: Term[];
}

export function compileInputs(p: Project, n: AilNode, s: Shared = p): Inputs {
  const text = visibleText(p, n);
  const names = tokensIn(text, s.tokens);
  const css = !!s.target?.settings["tokens-css"];
  return {
    settings: compileSettings(s, n, names.length > 0),
    tokens: names.map((k) => [k, css ? null : s.tokens[k]!]),
    terms: termsIn(text, s.glossary),
  };
}

/**
 * What of the shared spec a node's checks depend on: what it is compiled with, the values of the tokens it names (they
 * change its screens, even where its code reaches them by name), and how checks are written and run.
 */
export function checkInputs(p: Project, n: AilNode, s: Shared = p): string {
  const c = compileInputs(p, n, s);
  const checks = s.target ? s.target.order.filter((k) => k.startsWith("checks.")).map((k) => [k, s.target!.settings[k]]) : [];
  return JSON.stringify({
    settings: c.settings, checks,
    tokens: c.tokens.map(([k]) => [k, s.tokens[k] ?? null]),
    terms: c.terms.map((t) => [t.term, t.plain, t.formal]),
  });
}

/** The values of the tokens a node names: what its screens show, though its code reaches the tokens by name. */
export const tokenValues = (p: Project, n: AilNode): [string, string][] =>
  tokensIn(visibleText(p, n), p.tokens).map((k) => [k, p.tokens[k]!]);
