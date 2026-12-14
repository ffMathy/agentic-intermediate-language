// Canonical forms and content hashes.
//
// Hashes ignore comments, blank lines, indentation width, section order and
// runs of whitespace outside string literals. Two IL texts with the same
// meaning hash the same, so cosmetic edits never trigger recompilation.
import { createHash } from "node:crypto";
import { PROVENANCE, type AilNode, type Section } from "./parse.ts";
import { checkInputs, compileInputs, type Inputs } from "./inputs.ts";
import { ancestors, modulePath, specModulePath, type Project } from "./project.ts";
import { partsEntryPath, siteParts, stagePath } from "./parts.ts";

export const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

function normalizeLine(line: string): string {
  let out = "";
  let inQuote = false;
  let lastSpace = false;
  for (const ch of line.trim()) {
    if (ch === '"') inQuote = !inQuote;
    if (!inQuote && /\s/.test(ch)) { if (!lastSpace) out += " "; lastSpace = true; continue; }
    lastSpace = false;
    out += ch;
  }
  return out;
}

export function canonicalSection(s: Section): string {
  // keep relative nesting (2 spaces per level) but normalise everything else
  const lines = (s.inline ? [s.inline, ...s.body] : s.body).map((l) => {
    const depth = Math.round((l.length - l.trimStart().length) / 2);
    return "  ".repeat(depth) + normalizeLine(l);
  });
  return `${s.key}\n${lines.join("\n")}`;
}

export function canonicalNode(n: AilNode, only?: string[], skip: string[] = [], opts: { reasons?: boolean } = {}): string {
  const reasons = opts.reasons ?? true;
  const sections = n.sections
    .filter((s) => !PROVENANCE.has(s.key) && (!only || only.includes(s.key)) && !skip.includes(s.key))
    .map((s) => reasons ? canonicalSection(s) : withoutReasons(canonicalSection(s)))
    .sort();
  const level = reasons ? ` level:${n.level ?? "-"}` : "";
  return [`node ${n.name} : ${n.kind}${level} ${[...n.tags].sort().map((t) => "@" + t).join(" ")}`.trim(), ...sections].join("\n");
}

/**
 * A canonical section without the reasons for its decisions: each `because` line and the lines that continue it, and
 * the `because …` of a `rejected` alternative. A reason, like a `why`, is intent: the code does the same with another.
 */
export function withoutReasons(section: string): string {
  const out: string[] = [];
  let skipDeeper = -1;
  for (const line of section.split("\n")) {
    const depth = line.length - line.trimStart().length;
    const text = line.trimStart();
    if (skipDeeper >= 0 && depth > skipDeeper) continue;
    skipDeeper = -1;
    if (text.startsWith("because ") || text === "because") { skipDeeper = depth; continue; }
    if (text.startsWith("rejected ")) {
      const at = text.indexOf(" because ");
      if (at >= 0) { out.push(line.slice(0, depth) + text.slice(0, at)); skipDeeper = depth; continue; }
    }
    out.push(line);
  }
  return out.join("\n");
}

/** The public contract of a node: what dependants are allowed to see — its
 * observable behaviour, and (for views and flows) the props it binds. */
export const contractOf = (n: AilNode) => canonicalNode(n, ["what", "binds"], [], { reasons: false });

/**
 * What a node is, without its `why`: everything its code is built from. A `why` is intent, for tie-breaking: changing
 * one rebuilds nothing, and a build says which nodes it was not rebuilt for (intentHash).
 */
export const behaviourOf = (n: AilNode) => canonicalNode(n, undefined, ["why"], { reasons: false });

/** Target settings that describe the checks only (`checks.path`, `checks.run`, `checks.harness`, …): no module depends on them. */
export const isCheckSetting = (key: string) => key.startsWith("checks.");

const deps = (p: Project, n: AilNode) => n.uses.map((u) => p.nodes.get(u)).filter(Boolean) as AilNode[];
const terms = (i: Inputs) => JSON.stringify(i.terms.map((t) => [t.term, t.plain, t.formal]));

/** The hash of the conventions a node was compiled with: the target settings and the tokens it uses. */
export function conventionsHash(p: Project, n: AilNode): string {
  const i = compileInputs(p, n);
  return sha256(JSON.stringify([i.settings, i.tokens]));
}

/**
 * The compile hash of a node: everything that goes into its compile context, but for the `why`s. Of what the project
 * shares, only the target settings, tokens and terms it uses count (inputs.ts). Changing a dependency's `how` does
 * NOT change it (encapsulation); changing its `what` does.
 */
export function compileHash(p: Project, n: AilNode): string {
  const i = compileInputs(p, n);
  return sha256([
    "ail-compile-v4",
    JSON.stringify(i.settings),
    JSON.stringify(i.tokens),
    terms(i),
    behaviourOf(n),
    `at ${modulePath(p, n) ?? "-"}`,
    // A part's stage, and the parts site's entry with every page it serves (not in a project without a parts site).
    ...(stagePath(p, n) ? [`stage at ${stagePath(p, n)}`] : []),
    ...(partsEntryPath(p, n) ? [`parts at ${partsEntryPath(p, n)}`, ...siteParts(p).map((x) => `${x.node.name} ${x.stage} ${x.pages.map((g) => g.path).join(" ")}`)] : []),
    // The spec module's location is in every context when configured.
    ...(specModulePath(p) ? [`spec module at ${specModulePath(p)}`] : []),
    ...deps(p, n).map((d) => `${contractOf(d)}\nat ${modulePath(p, d) ?? "-"}`).sort(),
  ].join("\n---\n"));
}

/** The intent a node was built with: its own `why` and those above it. Changing it rebuilds nothing; a build reports it. */
export function intentHash(p: Project, n: AilNode): string {
  return sha256(["ail-intent-v2", ...ancestors(p, n.name).map((a) => canonicalNode(a, ["why"])), canonicalNode(n, ["why"]), reasonsOf(n)].join("\n---\n"));
}

/**
 * The hash of a node's spec alone: its compile hash without the target and the output paths. An adopted node has no
 * generated code, so the target's conventions for generated code don't concern it; only this decides when it is out
 * of date.
 */
export function specHash(p: Project, n: AilNode): string {
  return sha256([
    "ail-spec-v3",
    terms(compileInputs(p, n)),
    behaviourOf(n),
    ...deps(p, n).map(contractOf).sort(),
  ].join("\n---\n"));
}

/** What a node's spec says beyond its behaviour: its level and the reasons for its decisions. */
const reasonsOf = (n: AilNode) => `level:${n.level ?? "-"}\n${n.decisions.map((d) => [d.because, ...d.rejected.map((r) => r.because)].join("\n")).join("\n")}`;

/** What a node's checks test of the spec: its spec, with the values of the tokens it uses and how checks run. */
export function checkSpecHash(p: Project, n: AilNode, spec: (p: Project, n: AilNode) => string = specHash): string {
  return sha256(["ail-check-spec-v1", spec(p, n), checkInputs(p, n)].join("\n---\n"));
}

// --- earlier versions --------------------------------------------------------
// A lock written by an earlier ail holds hashes of the forms below. A node whose recorded hash is its earlier hash
// was built from the spec as it is now, so its build stands: the build brings its lock entry up to date (plan.ts,
// upgradeLock) instead of compiling it again. Upgrading ail never rebuilds a project.

function legacyTargetHash(p: Project): string {
  const t = p.target;
  return sha256(JSON.stringify({
    target: t ? t.order.filter((k) => !isCheckSetting(k)).map((k) => [k, t.settings[k]]) : null,
    tokens: Object.entries(p.tokens).sort(),
  }));
}

// ail-compile-v3 and ail-spec-v2 hashed the reasons for decisions and the level as behaviour.
const behaviourV3 = (n: AilNode) => canonicalNode(n, undefined, ["why"]);
const contractV3 = (n: AilNode) => canonicalNode(n, ["what", "binds"]);

/** The compile hash an earlier ail recorded (ail-compile-v3): the reasons and the level counted as behaviour. */
export function compileHashV3(p: Project, n: AilNode): string {
  const i = compileInputs(p, n);
  return sha256([
    "ail-compile-v3",
    JSON.stringify(i.settings),
    JSON.stringify(i.tokens),
    terms(i),
    behaviourV3(n),
    `at ${modulePath(p, n) ?? "-"}`,
    ...(stagePath(p, n) ? [`stage at ${stagePath(p, n)}`] : []),
    ...(partsEntryPath(p, n) ? [`parts at ${partsEntryPath(p, n)}`, ...siteParts(p).map((x) => `${x.node.name} ${x.stage} ${x.pages.map((g) => g.path).join(" ")}`)] : []),
    ...(specModulePath(p) ? [`spec module at ${specModulePath(p)}`] : []),
    ...deps(p, n).map((d) => `${contractV3(d)}\nat ${modulePath(p, d) ?? "-"}`).sort(),
  ].join("\n---\n"));
}

/** The spec hash an earlier ail recorded for an adopted node (ail-spec-v2). */
export function specHashV2(p: Project, n: AilNode): string {
  return sha256(["ail-spec-v2", terms(compileInputs(p, n)), behaviourV3(n), ...deps(p, n).map(contractV3).sort()].join("\n---\n"));
}

/** The intent an earlier ail recorded (ail-intent-v1): the `why`s alone. */
export function intentHashV1(p: Project, n: AilNode): string {
  return sha256(["ail-intent-v1", ...ancestors(p, n.name).map((a) => canonicalNode(a, ["why"])), canonicalNode(n, ["why"])].join("\n---\n"));
}

/** Every compile hash an earlier ail may have recorded for a node as it is now. */
export const earlierCompileHashes = (p: Project, n: AilNode) => [compileHashV3(p, n), legacyCompileHash(p, n)];
/** Every spec hash an earlier ail may have recorded for an adopted node as it is now. */
export const earlierSpecHashes = (p: Project, n: AilNode) => [specHashV2(p, n), legacySpecHash(p, n)];

/** The compile hash an earlier ail recorded (ail-compile-v2): the whole target, every token and term, the `why`s. */
export function legacyCompileHash(p: Project, n: AilNode): string {
  return sha256([
    "ail-compile-v2",
    legacyTargetHash(p),
    JSON.stringify(p.glossary.map((t) => [t.term, t.plain, t.formal])),
    ...ancestors(p, n.name).map((a) => canonicalNode(a, ["why"])),
    canonicalNode(n),
    `at ${modulePath(p, n) ?? "-"}`,
    ...(specModulePath(p) ? [`spec module at ${specModulePath(p)}`] : []),
    ...deps(p, n).map((d) => `${contractOf(d)}\nat ${modulePath(p, d) ?? "-"}`).sort(),
  ].join("\n---\n"));
}

/** The spec hash an earlier ail recorded for an adopted node (ail-spec-v1). */
export function legacySpecHash(p: Project, n: AilNode): string {
  return sha256([
    "ail-spec-v1",
    JSON.stringify(p.glossary.map((t) => [t.term, t.plain, t.formal])),
    ...ancestors(p, n.name).map((a) => canonicalNode(a, ["why"])),
    canonicalNode(n),
    ...deps(p, n).map(contractOf).sort(),
  ].join("\n---\n"));
}

/** Hash of what a node's derived checks were generated from. */
export function oracleHash(p: Project, n: AilNode): string {
  return sha256([
    "ail-oracle-v2",
    canonicalNode(n, ["what", "look", "copy", "binds", "verify"], [], { reasons: false }),
    ...deps(p, n).map(contractOf).sort(),
  ].join("\n---\n"));
}

/** The oracle hash an earlier ail pinned in a derived check (ail-oracle-v1): the reasons and the level counted. */
export function oracleHashV1(p: Project, n: AilNode): string {
  return sha256([
    "ail-oracle-v1",
    canonicalNode(n, ["what", "look", "copy", "binds", "verify"]),
    ...deps(p, n).map(contractV3).sort(),
  ].join("\n---\n"));
}

/** Whether a derived check's pinned hash is what it would be derived from now, by this ail or an earlier one. */
export const oraclePinned = (p: Project, n: AilNode, pinned: string | null | undefined) =>
  !!pinned && (pinned === oracleHash(p, n).slice(0, 16) || pinned === oracleHashV1(p, n).slice(0, 16));
