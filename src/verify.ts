// `ail verify`: the IL is the oracle. Generated code is accepted only if it
// passes every check derived from its node.
//
//   exists     the module file is there
//   drift      the file matches what the lock says was generated
//   imports    the module imports only what its `uses` allow (encapsulation)
//   examples   `expr => expected` lines run as tests, translated mechanically
//              from AIL notation (ailToJs)
//   derived    tests derived once from scenarios/verify, pinned by oracle hash
//   tests      of a node with a look, a flow or the root: no test code; an agent
//              performs its scenarios in the running app (perform.ts), and its
//              verdict is passed in
//   typecheck  tsc over the project, when TypeScript is installed
//
// A target in another language names its own checks: `checks.path` says where
// a node's check file goes and `checks.run` how to run it (e.g. xUnit and
// `dotnet test`). Its examples are then written into that check alongside the
// scenarios, since they can't be translated mechanically into its language.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, normalize, relative, resolve } from "node:path";
import { oracleHash, oraclePinned } from "./hash.ts";

import { fileHash, readLock } from "./lock.ts";
import type { AilNode } from "./parse.ts";
import { ownFiles } from "./parts.ts";
import { agentVerified, AIL_HOME, expandPath, isCompilable, kebab, modulePath, specModulePath, topoByUses, type Project } from "./project.ts";

export interface Check {
  kind: string; ok: boolean; severity: "error" | "warning"; detail: string;
  /** For `tests`: every test that ran, passed or failed. */
  tests?: TestResult[];
  /** For `tests` an agent performed: the scenarios this machine can't perform, and what each needs (perform.ts). */
  elsewhere?: Elsewhere[];
}
/** A scenario left for a machine that can perform it, and what it needs. */
export interface Elsewhere { test: string; needs: string }
export interface VerifyResult { node: string; ok: boolean; checks: Check[] }

export const pass = (kind: string, detail = ""): Check => ({ kind, ok: true, severity: "error", detail });
const fail = (kind: string, detail: string, severity: "error" | "warning" = "error"): Check => ({ kind, ok: false, severity, detail });

/**
 * The failures of a run, without passing tests or file noise: what a retry needs.
 * Each failed test keeps its name, its error and the expected/received diff;
 * source frames and stack lines outside the generated code are dropped.
 */
export function errorExcerpt(output: string, maxLines = 60): string {
  const lines = output.split("\n");
  const out: string[] = [];
  let block: string[] = [];
  let inError = false;
  const flush = (name?: string) => { if (name) out.push(name); out.push(...block); block = []; inError = false; };
  for (const raw of lines) {
    const l = raw.trimEnd();
    if (/^\(fail\)/.test(l)) { flush(l); continue; }
    if (/^\(pass\)|^\(skip\)|^\(todo\)/.test(l)) { block = []; inError = false; continue; }
    if (/^\s*error: react-stack-top-frame/.test(l)) continue;
    if (/^\s*(error:|TypeError:|ReferenceError:|SyntaxError:)/.test(l)) { inError = true; block.push(l); continue; }
    if (!inError) continue;
    if (/^\s+at /.test(l)) { if (/src\/gen|checks\//.test(l)) block.push(l); continue; }
    if (/^\s*\d+\s*\|/.test(l) || /^\s*\^\s*$/.test(l) || l.trim() === "") continue; // source frame
    block.push(l.length > 200 ? l.slice(0, 200) + "…" : l);
  }
  // Errors with no test around them (e.g. a module that fails to load).
  out.push(...block);
  return out.slice(0, maxLines).join("\n");
}

export interface TestResult { name: string; ok: boolean }

const unescapeXml = (s: string) => s.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

/** The tests of a JUnit report, in run order, each passed or failed, without skipped or todo tests. */
export function junitResults(xml: string): TestResult[] {
  const out: TestResult[] = [];
  for (const m of xml.matchAll(/<testcase\b([^>]*?)(\/>|>([\s\S]*?)<\/testcase>)/g)) {
    const inner = m[3] ?? "";
    if (/<skipped\b/.test(inner)) continue;
    out.push({ name: unescapeXml(/\bname="([^"]*)"/.exec(m[1]!)?.[1] ?? ""), ok: !/<(failure|error)\b/.test(inner) });
  }
  return out;
}

export function runBunTest(cwd: string, files: string[], env: Record<string, string> = {}, args: string[] = []): { ok: boolean; failures: string[]; passes: number; output: string; tests: TestResult[] } {
  // A JUnit report alongside the usual output: it names every test, passed or failed.
  const tmp = mkdtempSync(join(tmpdir(), "ail-test-"));
  const report = join(tmp, "report.xml");
  try {
    const r = Bun.spawnSync(["bun", "test", "--reporter=junit", `--reporter-outfile=${report}`, ...args, ...files.map((f) => (f.startsWith("/") ? f : "./" + f))], {
      cwd, env: { ...process.env, NO_COLOR: "1", FORCE_COLOR: "0", ...env }, stdout: "pipe", stderr: "pipe",
    });
    const output = r.stdout.toString() + r.stderr.toString();
    const failures = [...output.matchAll(/^\(fail\)\s+(.*)$/gm)].map((m) => m[1]!.trim());
    const passes = Number(/^\s*(\d+) pass/m.exec(output)?.[1] ?? 0);
    const tests = existsSync(report) ? junitResults(readFileSync(report, "utf8")) : [];
    return { ok: r.exitCode === 0, failures, passes, output, tests };
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

/** Modules a node may import, as normalized paths without extension. */
function allowedImports(p: Project, n: AilNode): { relative: Set<string>; packages: string[] } {
  const strip = (s: string) => normalize(s).replace(/\.(tsx?|css)$/, "");
  const rel = new Set<string>();
  for (const u of n.uses) { const d = p.nodes.get(u); const mp = d && modulePath(p, d); if (mp) rel.add(strip(mp)); }
  const s = p.target?.settings ?? {};
  if (s["tokens-css"]) rel.add(strip(s["tokens-css"]));
  const sm = specModulePath(p);
  if (sm) rel.add(strip(sm));
  return { relative: rel, packages: (s["libs"] ?? "").split(/[\s,]+/).filter(Boolean) };
}

export function checkImports(p: Project, n: AilNode, source: string): Check {
  // Imports are read in JavaScript's syntax; a target in another language relies on its own compiler.
  if (foreignChecks(p)) return pass("imports", "not read for this target's language");
  const path = modulePath(p, n)!;
  const allowed = allowedImports(p, n);
  const bad: string[] = [];
  for (const m of source.matchAll(/(?:^|\n)\s*(?:import|export)\s[^"'\n]*?from\s*["']([^"']+)["']|(?:^|\n)\s*import\s*["']([^"']+)["']/g)) {
    const spec = m[1] ?? m[2]!;
    if (spec.startsWith(".")) {
      const target = normalize(join(dirname(path), spec)).replace(/\.(tsx?|css)$/, "");
      if (!allowed.relative.has(target) && !allowed.relative.has(target + "/index")) bad.push(spec);
    } else if (!allowed.packages.some((pkg) => spec === pkg || spec.startsWith(pkg + "/"))) bad.push(spec);
  }
  return bad.length
    ? fail("imports", `imports outside its \`uses\` and the target's libs: ${bad.join(", ")} — add the dependency to \`uses\` in the IL, or remove the import`)
    : pass("imports");
}

/**
 * An AIL expression (docs/language.md, "Values") as JavaScript, for the
 * example runner: `nothing` is null, `is`/`is not` are identity, `and`, `or`,
 * `not` and `×` are operators. Quoted text is left alone.
 */
export function ailToJs(src: string): string {
  return src.split(/("(?:[^"\\]|\\.)*")/).map((part, i) => i % 2 ? part : part
    .replace(/\bnothing\b/g, "null")
    .replace(/\bis not\b/g, "!==").replace(/\bis\b/g, "===")
    .replace(/\band\b/g, "&&").replace(/\bor\b/g, "||").replace(/\bnot\s+/g, "!")
    .replace(/×/g, "*").replace(/≤/g, "<=").replace(/≥/g, ">=")).join("");
}

/**
 * An example as two JavaScript expressions. `where name = value` after the
 * expected value names a value both sides use (any number of `where`s).
 */
export function exampleJs(expr: string, expected: string): { actual: string; expected: string } {
  const parts = expected.split(/\s+where\s+/);
  const binds = parts.slice(1).map((b) => /^([A-Za-z_]\w*)\s*=\s*(.+)$/.exec(b.trim())).filter((m): m is RegExpExecArray => !!m);
  const wrap = (body: string) => binds.reduceRight((inner, [, name, value]) => `((${name}) => ${inner})(${ailToJs(value!)})`, `(${ailToJs(body)})`);
  return { actual: wrap(expr), expected: wrap(parts[0]!.trim()) };
}

export function examplesTestSource(p: Project, n: AilNode): string {
  const abs = (rel: string) => resolve(p.root, rel);
  const deps = n.uses.map((u) => p.nodes.get(u)).filter((d): d is AilNode => !!d && !!modulePath(p, d));
  const lines = [
    `// Generated by \`ail build\` from the examples of ${n.name}. Do not edit.`,
    `import { test, expect } from "bun:test";`,
    ...deps.map((d, i) => `import * as __d${i} from ${JSON.stringify(abs(modulePath(p, d)!))};`),
    `import * as __self from ${JSON.stringify(abs(modulePath(p, n)!))};`,
    `const __scope: Record<string, unknown> = { ${deps.map((_, i) => `...__d${i}, `).join("")}...__self };`,
    `const __eval = (src: string) => new Function(...Object.keys(__scope), "return (" + src + ");")(...Object.values(__scope));`,
  ];
  n.examples.forEach((e, i) => {
    lines.push(`test(${JSON.stringify(`${n.name} example ${i + 1}: ${e.expr} => ${e.expected}`)}, () => {`);
    const js = exampleJs(e.expr, e.expected);
    lines.push(`  expect(__eval(${JSON.stringify(js.actual)})).toEqual(__eval(${JSON.stringify(js.expected)}));`);
    lines.push(`});`);
  });
  return lines.join("\n") + "\n";
}

export const checksDir = (p: Project) => join(p.root, p.config.checksDir ?? "checks");

/**
 * How a target in another language checks its nodes: `checks.path`, where a
 * node's check goes, and `checks.run`, the command that runs it. Null for the
 * default, bun tests in TypeScript.
 */
export function foreignChecks(p: Project, n?: AilNode): { path: string; run: string } | null {
  const s = p.target?.settings ?? {};
  if (!s["checks.path"] || !s["checks.run"]) return null;
  // A kind may have checks of its own (`checks.path.view`, `checks.run.view`): a view's, say, need the UI toolkit.
  const kind = n && s[`checks.path.${n.kind}`] && s[`checks.run.${n.kind}`] ? n.kind : null;
  return kind ? { path: s[`checks.path.${kind}`]!, run: s[`checks.run.${kind}`]! } : { path: s["checks.path"], run: s["checks.run"] };
}

/** Every place a foreign target's derived checks may live: its `checks.path`, and those of its kinds. */
export function foreignCheckPaths(p: Project): string[] {
  const s = p.target?.settings ?? {};
  if (!foreignChecks(p)) return [];
  return Object.keys(s).filter((k) => k === "checks.path" || (k.startsWith("checks.path.") && s[`checks.run.${k.slice("checks.path.".length)}`])).map((k) => s[k]!);
}

/** The comment that starts a line in a check file, by its extension. */
export const commentPrefix = (file: string) => (/\.(py|rb|sh|ps1|ya?ml|toml|r|pl|ex|exs|jl)$/i.test(file) ? "#" : "//");

/** The `ail-derived-from` header line in any check file, whatever its comment syntax. */
export const DERIVED_HEADER = /^(?:\/\/|#) ail-derived-from:\s*(\w+)@([0-9a-f]+)/;

export function derivedCheckFile(p: Project, n: AilNode): { file: string | null; pinned: string | null } {
  if (foreignChecks(p)) {
    const file = join(p.root, checkPath(p, n));
    if (!existsSync(file)) return { file: null, pinned: null };
    return { file, pinned: DERIVED_HEADER.exec(readFileSync(file, "utf8"))?.[2] ?? null };
  }
  const dir = join(checksDir(p), n.dir);
  if (!existsSync(dir)) return { file: null, pinned: null };
  const name = readdirSync(dir).find((f) => f === `${kebab(n.name)}.test.ts` || f === `${kebab(n.name)}.test.tsx`);
  if (!name) return { file: null, pinned: null };
  const file = join(dir, name);
  const pinned = /ail-derived-from:\s*\w+@([0-9a-f]+)/.exec(readFileSync(file, "utf8"))?.[1] ?? null;
  return { file, pinned };
}

/** Does the node need a derived check? With foreign checks, its examples go in it too. An agent verifies the rest. */
export function needsDerivedCheck(n: AilNode, p?: Project): boolean {
  if (agentVerified(n)) return false;
  return n.scenarios.length > 0 || n.sections.some((s) => s.key === "verify") || (!!p && !!foreignChecks(p) && n.examples.length > 0);
}

/** Run a target's own checks: `checks.run`, with {files}, {name}, {kebab} and {dir} filled in. Exit code 0 passes. */
export function runForeignCheck(p: Project, n: AilNode, files: string[], env: Record<string, string> = {}): { ok: boolean; output: string } {
  const cmd = foreignChecks(p, n)!.run
    .replace(/\{files\}/g, files.map((f) => JSON.stringify(relative(p.root, f))).join(" "))
    .replace(/\{name\}/g, n.name).replace(/\{kebab\}/g, kebab(n.name)).replace(/\{dir\}/g, n.dir);
  const r = Bun.spawnSync(["sh", "-c", cmd], { cwd: p.root, env: { ...process.env, NO_COLOR: "1", FORCE_COLOR: "0", ...env }, stdout: "pipe", stderr: "pipe" });
  return { ok: r.exitCode === 0, output: (r.stdout.toString() + r.stderr.toString()).trim() };
}

/** What an agent found when it performed a node's scenarios, by node: its `tests` check (verify.ts, verifyNode). */
export type AgentVerdicts = Map<string, Check>;

/** The check of an agent-verified node that no agent verified in this run. */
export const unverified = (why = "no agent performed its scenarios in this run: `ail build` has one do so, with a model") => fail("tests", why);

export function verifyNode(p: Project, n: AilNode, opts: { checkDrift?: boolean; agent?: AgentVerdicts; agentLater?: boolean } = {}): VerifyResult {
  const checks: Check[] = [];
  // An agent-verified node's scenarios are performed in the running app: its verdict, or that none was reached.
  // While compiling (`agentLater`), only what can be checked without the app: an agent performs it once it is built.
  const agent = () => (agentVerified(n) && !opts.agentLater ? [opts.agent?.get(n.name) ?? unverified()] : []);
  const done = () => ({ node: n.name, ok: checks.every((c) => c.ok || c.severity === "warning"), checks });
  const path = modulePath(p, n);
  if (!path) {
    checks.push(pass("exists", agentVerified(n) ? "written by hand; an agent performs its scenarios in the app" : "not compilable; nothing to verify"), ...agent());
    return done();
  }
  const abs = join(p.root, path);
  const adopted = readLock(p).nodes[n.name];
  if (adopted?.adopted && !existsSync(abs)) {
    checks.push(pass("exists", "built by the existing app (adopted); the agent-verified nodes that use it prove it"), ...agent());
    return done();
  }
  if (!existsSync(abs)) return { node: n.name, ok: false, checks: [fail("exists", `${path} does not exist; run \`ail build\``)] };
  checks.push(pass("exists", path));

  if (opts.checkDrift !== false) {
    const entry = readLock(p).nodes[n.name];
    const actual = fileHash(p, path);
    // Its stage on the parts site, or the parts site's entry, is generated with it, and drifts the same way.
    const drifted = ownFiles(p, n).filter((f) => entry?.files[f] !== (f === path ? actual : fileHash(p, f)));
    if (!entry) checks.push(fail("drift", "not recorded in ail.lock.json (compile or submit it through ail)", "warning"));
    else if (drifted.length) checks.push(fail("drift", `${drifted.join(", ")} ${drifted.length > 1 ? "differ" : "differs"} from the generated version; change the spec instead and rebuild`));
    else checks.push(pass("drift"));
  }

  checks.push(checkImports(p, n, readFileSync(abs, "utf8")));
  // While compiling, the files it wrote (its module, and its stage or the parts site's entry) must type-check: errors
  // elsewhere in the project are other nodes' and don't hold this one back.
  if (opts.agentLater) { const tc = typecheckFiles(p, ownFiles(p, n)); if (tc) checks.push(tc); }

  const testFiles: string[] = [];
  const foreign = foreignChecks(p);
  if (n.examples.length && !foreign) {
    const dir = join(p.root, ".ail", "verify");
    mkdirSync(dir, { recursive: true });
    const f = join(dir, `${kebab(n.name)}.examples.test.ts`);
    writeFileSync(f, examplesTestSource(p, n));
    testFiles.push(f);
  }
  if (needsDerivedCheck(n, p)) {
    const { file, pinned } = derivedCheckFile(p, n);
    const want = oracleHash(p, n).slice(0, 16);
    if (!file) checks.push(fail("derived", `${foreign ? "examples/" : ""}scenarios/verify have no derived check; \`ail build\` derives it`, foreign ? "error" : "warning"));
    else if (!oraclePinned(p, n, pinned)) checks.push(fail("derived", `${file.slice(p.root.length + 1)} was derived from an older spec (${pinned} ≠ ${want}); re-derive and review`));
    else testFiles.push(file);
  }
  if (testFiles.length && foreign) {
    const r = runForeignCheck(p, n, testFiles);
    const tail = r.output.split("\n").slice(-40).join("\n");
    checks.push(r.ok ? pass("tests", tail.split("\n").filter(Boolean).at(-1) ?? "passed") : fail("tests", tail));
  } else if (testFiles.length) {
    const r = runBunTest(p.root, testFiles);
    if (r.ok) checks.push({ ...pass("tests", `${r.passes} passed`), tests: r.tests });
    else checks.push({ ...fail("tests", r.failures.length ? `${r.failures.map((f) => "✗ " + f).join("\n")}\n${errorExcerpt(r.output)}` : r.output.trim().split("\n").slice(-25).join("\n")), tests: r.tests });
  }
  checks.push(...agent());
  return done();
}

/** tsc over the project, failing only on errors in `files` (paths relative to the root); null without TypeScript. */
export function typecheckFiles(p: Project, files: string[]): Check | null {
  const tsc = join(p.root, "node_modules", "typescript", "bin", "tsc");
  if (!files.length || !existsSync(tsc) || !existsSync(join(p.root, "tsconfig.json"))) return null;
  const r = Bun.spawnSync(["bun", tsc, "--noEmit", "--pretty", "false", "-p", p.root], { cwd: p.root, stdout: "pipe", stderr: "pipe" });
  const mine = (r.stdout.toString() + r.stderr.toString()).split("\n").filter((l) => files.some((f) => l.startsWith(`${f}(`)));
  return mine.length ? fail("typecheck", mine.slice(0, 20).join("\n")) : pass("typecheck");
}

export function typecheck(p: Project): Check | null {
  const tsc = join(p.root, "node_modules", "typescript", "bin", "tsc");
  if (!existsSync(tsc) || !existsSync(join(p.root, "tsconfig.json"))) return null;
  const r = Bun.spawnSync(["bun", tsc, "--noEmit", "-p", p.root], { cwd: p.root, stdout: "pipe", stderr: "pipe" });
  const out = (r.stdout.toString() + r.stderr.toString()).trim();
  return r.exitCode === 0 ? pass("typecheck") : fail("typecheck", out.split("\n").slice(0, 30).join("\n"));
}

export function verifyProject(p: Project, names?: string[], agent?: AgentVerdicts): { results: VerifyResult[]; typecheck: Check | null; ok: boolean } {
  const targets = topoByUses(p, p.ordered.filter((n) => (isCompilable(p, n) || agentVerified(n)) && (!names?.length || names.includes(n.name))));
  const results = targets.map((n) => verifyNode(p, n, { agent }));
  const tc = typecheck(p);
  return { results, typecheck: tc, ok: results.every((r) => r.ok) && (tc?.ok ?? true) };
}

export function formatVerify(r: { results: VerifyResult[]; typecheck: Check | null; ok: boolean }): string {
  const out: string[] = [];
  for (const res of r.results) {
    out.push(`${res.ok ? "✓" : "✗"} ${res.node}`);
    for (const c of res.checks) {
      const mark = c.ok ? "  ✓" : c.severity === "warning" ? "  !" : "  ✗";
      out.push(`${mark} ${c.kind.padEnd(10)} ${c.detail.split("\n").join("\n               ")}`);
    }
  }
  if (r.typecheck) out.push(`${r.typecheck.ok ? "✓" : "✗"} typecheck ${r.typecheck.detail}`);
  out.push(r.ok ? "\nall checks passed" : "\nverification FAILED");
  return out.join("\n");
}

/** Model instructions shipped with ail (prompts/<name>.md). */
export function loadPrompt(name: string): string {
  return readFileSync(join(AIL_HOME, "prompts", `${name}.md`), "utf8").trim();
}

/** Where a node's derived check lives: checks/<dir>/<kebab>.test.ts(x), or the target's `checks.path`. */
export function checkPath(p: Project, n: AilNode): string {
  const foreign = foreignChecks(p);
  if (foreign) return expandPath(foreignChecks(p, n)!.path, n);
  const ext = n.kind === "view" || n.kind === "flow" ? "tsx" : "ts";
  return relative(p.root, join(checksDir(p), n.dir, `${kebab(n.name)}.test.${ext}`));
}

export const checkHeader = (p: Project, n: AilNode) => `${commentPrefix(checkPath(p, n))} ail-derived-from: ${n.name}@${oracleHash(p, n).slice(0, 16)}`;

/** Make sure a derived check starts with the header pinning it to the current spec. */
export function stampCheck(p: Project, n: AilNode, body: string): string {
  const header = checkHeader(p, n);
  return DERIVED_HEADER.test(body) ? body.replace(/^.*\n/, header + "\n") : `${header}\n${body}`;
}
