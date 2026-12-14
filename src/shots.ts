// Screenshots of the proofs. No test code exists for a node with a look, a
// flow or the root: an agent performs its scenarios in the running app
// (perform.ts), and the screens it saw are the proof. Each scenario's final
// screen comes with the steps that led to it: the screen just before each
// action the agent took (a click, typing, a wait), so a reviewer sees how it
// set the app up and drove it, not only where it ended. Each scenario has a
// folder beside the node's spec, shots/<nn>-<scenario>/: step-<kk>.png,
// final.png and a README.md that tells the scenario with them (what was asked,
// the verdict, the test data, every step). shots.json lists them with whether
// each scenario held. A pull request's description shows each README under its
// scenario (report.ts).
import { copyFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, relative, sep } from "node:path";
import type { AilNode } from "./parse.ts";
import { agentVerified, kebab, SHOTS, type Project } from "./project.ts";
import { afterCaptions, shownWidth } from "./captions.ts";
import { scenarioDoc, tasksOf, writeScreens, type Performance, type WrittenScenario } from "./perform.ts";
import { checksDir } from "./verify.ts";

/** A screen on the way to a test's final one: taken just before the agent took `action`, so it shows the app after the action before it. */
export interface Step { action: string; file: string; watched?: boolean }
/**
 * A scenario's final screen, with the steps that led to it, whether it held and why, and the test data the agent
 * used. `dir` is the scenario's folder and `doc` its README.md (absent in an older, flat layout).
 */
export interface Shot { node: string; test: string; file: string; dir?: string; doc?: string; steps?: Step[]; ok?: boolean; why?: string; data?: string[] }

const rel = (dir: string, f: string) => relative(dir, f).split(sep).join("/");
/** The index entry of a scenario: its test, its files (relative to the index's folder), its verdict, its data and steps. */
const indexEntry = (dir: string, s: Shot) => ({
  test: s.test, ...(s.dir ? { dir: rel(dir, s.dir) } : {}), file: rel(dir, s.file), ...(s.doc ? { doc: rel(dir, s.doc) } : {}),
  ...(s.ok !== undefined ? { ok: s.ok } : {}), ...(s.why ? { why: s.why } : {}), ...(s.data?.length ? { data: s.data } : {}),
  ...(s.steps?.length ? { steps: s.steps.map((t) => ({ action: t.action, file: rel(dir, t.file), ...(t.watched ? { watched: true } : {}) })) } : {}),
});

/** A test name as a file name: lower case, each run of other characters one "-", at most 60 characters. */
/** A scenario's folder name: short, so the links to it in a pull request's description stay short too. */
export const slugOf = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40).replace(/-$/, "") || "test";

// Every node an agent verifies keeps the screens of its proof beside its spec
// file, in its folder's shots/, with a shots.json index: a spec file holds one
// node, and a folder one spec file, so there is always room for them.
// So a spec folder holds the spec and the proof of how it behaves and looks,
// and a pull request shows both together. They are part of what a build
// produces, like the generated code: reviewed in pull requests, shown on pages
// through the spec module, and judged against the look. They are taken again
// whenever an agent verifies the node again (checked.ts says when).
// There is no other place for them: `shots` is a reserved folder name in a spec.

export { SHOTS };
export const nodeShotsDir = (p: Project, n: AilNode) => join(dirname(join(p.root, n.file)), SHOTS);
/** Where proof screenshots were kept before they moved beside the spec: moved by a build. */
export const legacyShotsDir = (p: Project) => join(checksDir(p), "shots");

/** Whether a file (relative to the project) is a committed proof screenshot or its index. */
export function isShotFile(p: Project, rel: string): boolean {
  const spec = relative(p.root, p.specRoot).split("\\").join("/");
  const f = rel.split("\\").join("/");
  const inSpec = spec ? (f.startsWith(spec + "/") ? f.slice(spec.length + 1) : null) : f;
  return inSpec !== null && !inSpec.endsWith(".ail.md") && new RegExp(`(^|/)${SHOTS}/`).test(inSpec);
}

/** Remove a shots/ folder: its scenario folders, any older flat screenshots and the index. Empty folders up to it go too. */
export function clearShots(dir: string): void {
  if (!existsSync(dir)) return;
  for (const f of readdirSync(dir)) rmSync(join(dir, f), { recursive: true, force: true });
  for (let d = dir; existsSync(d) && readdirSync(d).length === 0; d = dirname(d)) {
    rmdirSync(d);
    if (basename(d) === SHOTS) break;
  }
}

/** Every committed screenshot folder: the folders under the spec that hold a shots.json, in path order. */
export function shotFolders(p: Project): string[] {
  if (!existsSync(p.specRoot)) return [];
  const legacy = legacyShotsDir(p);
  return [...new Bun.Glob(`**/${SHOTS}/**/shots.json`).scanSync({ cwd: p.specRoot })]
    .filter((f) => !/(^|\/)(node_modules|\.[^/]+)\//.test(f))
    .map((f) => join(p.specRoot, dirname(f)))
    .filter((d) => d !== legacy && !d.startsWith(legacy + sep)).sort();
}

/** Screenshot folders of nodes that no longer exist, or that no agent verifies any more: removed by a build. */
export function orphanShots(p: Project): string[] {
  // Old end-to-end checks' screenshots (in shots/e2e/) go too.
  const keep = new Set(p.ordered.filter(agentVerified).map((n) => nodeShotsDir(p, n)));
  return shotFolders(p).filter((d) => !keep.has(d));
}

/**
 * Move screenshots that are not where they belong (in checks/shots/, where
 * they used to be kept, or in an older layout beside the spec) to their
 * node's place, by the node each index names. Those of nodes that are gone
 * from checks/shots/, and end-to-end ones (in an e2e/ folder), are dropped;
 * screenshots already in their place are newer and are kept. True when
 * anything moved.
 */
export function relocateShots(p: Project): boolean {
  const old = legacyShotsDir(p);
  const moves: { from: string; to: string; legacy: boolean }[] = [];
  const target = (node: string, e2e: boolean) => {
    const n = p.nodes.get(node);
    return n && !e2e ? nodeShotsDir(p, n) : null;
  };
  const nodeOf = (dir: string) => (JSON.parse(readFileSync(join(dir, "shots.json"), "utf8")) as { node: string }).node;
  for (const dir of shotFolders(p)) {
    const to = target(nodeOf(dir), basename(dir) === "e2e" || dir.includes(`${sep}e2e${sep}`));
    if (to && to !== dir) moves.push({ from: dir, to, legacy: false });
  }
  if (existsSync(old)) for (const f of new Bun.Glob("**/shots.json").scanSync({ cwd: old })) {
    const from = join(old, dirname(f));
    const to = target(nodeOf(from), f.split("/").includes("e2e"));
    if (to) moves.push({ from, to, legacy: true });
  }
  if (!moves.length) {
    if (!existsSync(old)) return false;
    rmSync(old, { recursive: true, force: true });
    return true;
  }
  // Staged first: one folder's place can be another's old place (shots/<node>/ → shots/).
  const stage = mkdtempSync(join(tmpdir(), "ail-relocate-"));
  try {
    const staged = moves.map((m, i) => {
      const at = join(stage, String(i));
      mkdirSync(at);
      // Not an old e2e/ folder of end-to-end screenshots: those go.
      for (const file of readdirSync(m.from)) if (file !== "e2e") cpSync(join(m.from, file), join(at, file), { recursive: true });
      return { ...m, at };
    });
    for (const m of staged) clearShots(m.from);
    rmSync(old, { recursive: true, force: true });
    // Those beside the spec first: they are newer than any left in checks/shots/.
    for (const m of [...staged.filter((x) => !x.legacy), ...staged.filter((x) => x.legacy)]) {
      if (existsSync(join(m.to, "shots.json"))) continue;
      mkdirSync(m.to, { recursive: true });
      for (const file of readdirSync(m.at)) cpSync(join(m.at, file), join(m.to, file), { recursive: true });
    }
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
  return true;
}

/** A folder's committed screenshots: the index a build wrote, with absolute files. */
export function readShotsIndex(dir: string): { node: string; shots: Omit<Shot, "node">[] } | null {
  const f = join(dir, "shots.json");
  if (!existsSync(f)) return null;
  const idx = JSON.parse(readFileSync(f, "utf8")) as { node: string; shots: Omit<Shot, "node">[] };
  return {
    node: idx.node,
    shots: idx.shots.map((s) => ({
      ...s, file: join(dir, s.file), ...(s.dir ? { dir: join(dir, s.dir) } : {}), ...(s.doc ? { doc: join(dir, s.doc) } : {}),
      ...(s.steps?.length ? { steps: s.steps.map((t) => ({ ...t, file: join(dir, t.file) })) } : {}),
    })),
  };
}

/**
 * Save an agent's performance of a node as its committed proof: each scenario's final screen and the steps that led
 * there, beside the node's spec in shots/, with an index that says what each shows and whether its scenario held.
 */
export function saveScreens(p: Project, n: AilNode, perf: Performance): Shot[] {
  const dir = nodeShotsDir(p, n);
  // A scenario this machine couldn't perform keeps the proof another machine committed for it, if there is one.
  const away = new Set(perf.runs.filter((r) => r.elsewhere).map((r) => r.title));
  const kept = away.size ? (readShotsIndex(dir)?.shots ?? []).filter((s) => away.has(s.test) && s.dir && existsSync(s.dir)) : [];
  // Written to a scratch folder first, so a node's old screens stay whole until its new ones are all there.
  const tmp = mkdtempSync(join(tmpdir(), "ail-screens-"));
  try {
    const taken = writeScreens(n, perf, join(tmp, "taken"), slugOf);
    const keep = join(tmp, "kept");
    for (const s of kept) cpSync(s.dir!, join(keep, relative(dir, s.dir!)), { recursive: true });
    clearShots(dir);
    if (!taken.length && !kept.length) return [];
    mkdirSync(dir, { recursive: true });
    const from = (root: string) => (f: string) => join(dir, relative(root, f));
    const at = from(join(tmp, "taken"));
    const shots: Shot[] = taken.map((s) => {
      cpSync(s.dir, at(s.dir), { recursive: true });
      return { node: s.node, test: s.test, dir: at(s.dir), file: at(s.file), doc: at(s.doc), ok: s.ok, why: s.why, ...(s.data ? { data: s.data } : {}), ...(s.steps ? { steps: s.steps.map((t) => ({ ...t, file: at(t.file) })) } : {}) };
    });
    for (const s of kept) {
      cpSync(join(keep, relative(dir, s.dir!)), s.dir!, { recursive: true });
      shots.push({ ...s, node: n.name });
    }
    // In the node's order of scenarios, as its folders are numbered.
    const order = perf.runs.map((r) => r.title);
    shots.sort((a, b) => order.indexOf(a.test) - order.indexOf(b.test));
    writeFileSync(join(dir, "shots.json"), JSON.stringify({ node: n.name, shots: shots.map((s) => indexEntry(dir, s)) }, null, 2) + "\n");
    return shots;
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

/** The committed screenshots of these nodes (or of every node), copied under `outDir` in their folders, for a page that shows them. */
export function copyShots(p: Project, outDir: string, names?: string[]): Shot[] {
  const out: Shot[] = [];
  for (const n of p.ordered.filter((x) => agentVerified(x) && (!names || names.includes(x.name)))) {
    const idx = readShotsIndex(nodeShotsDir(p, n));
    if (!idx) continue;
    const from = nodeShotsDir(p, n), to = join(outDir, n.dir, kebab(n.name));
    mkdirSync(to, { recursive: true });
    const copy = (f: string) => { const d = join(to, relative(from, f)); mkdirSync(dirname(d), { recursive: true }); copyFileSync(f, d); return d; };
    for (const s of idx.shots) out.push({
      ...s, node: n.name, file: copy(s.file), ...(s.doc && existsSync(s.doc) ? { doc: copy(s.doc) } : {}), ...(s.dir ? { dir: join(to, relative(from, s.dir)) } : {}),
      ...(s.steps ? { steps: s.steps.map((t) => ({ ...t, file: copy(t.file) })) } : {}),
    });
  }
  return out;
}

/** Nodes a change can make look different: the changed ones, and the nodes that use them directly (the change in context). */
export function changedScreens(p: Project, changed: string[]): string[] {
  const out = new Set(changed);
  for (const c of changed) for (const u of p.ordered) if (u.uses.includes(c)) out.add(u.name);
  return p.ordered.filter((n) => out.has(n.name)).map((n) => n.name);
}

/** Markdown for screenshots, one collapsible group per node. Image links are `<base>/<path in outDir>`. */
export function renderShots(shots: Shot[], outDir: string, base = outDir): string {
  if (!shots.length) return "";
  const out = ["\n## Screens", "", "_The screen each scenario ended on when an agent performed it in the app, with the steps that led to it._"];
  for (const node of [...new Set(shots.map((s) => s.node))]) {
    const mine = shots.filter((s) => s.node === node);
    out.push("", `<details><summary><b>${node}</b> — ${mine.length} screen(s)</summary>`, "");
    const url = (file: string) => encodeURI(`${base.replace(/\/$/, "")}/${relative(outDir, file).split("\\").join("/")}`);
    for (const s of mine) out.push(scenarioBlock(s, url), "");
    out.push("</details>");
  }
  return out.join("\n") + "\n";
}

/** The steps that led to a final screen, as a collapsed block: each screen, captioned with what happened before it. */
export function stepsBlock(steps: Step[], link: (file: string) => string | null, indent = ""): string {
  const esc = (x: string) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const captions = afterCaptions(steps);
  const shown = steps.flatMap((t, k) => {
    const url = link(t.file);
    return url ? [`${indent}${k + 1}. ${esc(captions[k]!)}<br><img src="${url}" width="${shownWidth(t.file)}" alt="step ${k + 1}: ${esc(captions[k]!).replace(/"/g, "&quot;")}">`] : [];
  });
  if (!shown.length) return "";
  return [`${indent}<details><summary>How it got there: ${shown.length} step(s)</summary>`, "", ...shown, "", `${indent}</details>`].join("\n");
}

const escHtml = (x: string) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * A scenario as a collapsed block for a pull request or a page: its README.md (without its title, which the summary
 * shows), each image pointed through `link`; an image `link` can't place is left out. An older, flat screenshot (no
 * README) shows its final screen and its steps.
 */
export function scenarioBlock(s: Omit<Shot, "node">, link: (file: string) => string | null, indent = "", opts: { doc?: (file: string) => string | null } = {}): string {
  const mark = s.ok === false ? "❌" : s.ok ? "✅" : "📷";
  const summary = `${indent}<details><summary>${mark} ${escHtml(s.test)}${s.steps?.length ? ` · ${s.steps.length} step(s)` : ""}</summary>`;
  let body: string;
  if (s.doc && existsSync(s.doc)) {
    const at = dirname(s.doc);
    // With `doc` (a description that would be too long otherwise), the steps are listed without their screens, and
    // the README itself is linked for them.
    const page = opts.doc?.(s.doc) ?? null;
    let text = readFileSync(s.doc, "utf8").replace(/^# .*\n+/, "");
    if (page) text = text.replace(/<br>\n\s*<img src="step-[^"]*"[^>]*>/g, "").replace(/(\*\*Steps\*\* \(\d+\)\n)/, `$1\n[Every step with its screen](${page})\n`);
    body = text
      .replace(/<img src="([^"]+)"[^>]*>/g, (tag, src: string) => {
        const url = /^[a-z]+:/i.test(src) ? src : link(join(at, decodeURI(src)));
        return url ? tag.replace(`src="${src}"`, `src="${url}"`) : "";
      }).trim();
  } else {
    const url = link(s.file);
    body = [url ? `<img src="${url}" width="${shownWidth(s.file)}" alt="${escHtml(s.test).replace(/"/g, "&quot;")}">` : "", s.steps?.length ? stepsBlock(s.steps, link) : ""].filter(Boolean).join("\n\n");
  }
  const lines = body.split("\n").map((l) => (l ? indent + l : l));
  return [summary, "", ...lines, "", `${indent}</details>`].join("\n");
}

/**
 * Give screenshots kept flat (<nn>-<test>.png and <nn>-<test>-step-<kk>.png beside shots.json, as builds before
 * scenario folders wrote them) a folder per scenario, with its README.md, written from the index and the node's
 * scenario. True when any moved. Screens and verdicts stay as they were: only their place changes.
 */
export function upgradeShots(p: Project): boolean {
  let moved = false;
  for (const dir of shotFolders(p)) {
    const f = join(dir, "shots.json");
    const idx = JSON.parse(readFileSync(f, "utf8")) as { node: string; shots: (Omit<Shot, "node"> & { dir?: string })[] };
    if (idx.shots.every((s) => s.dir)) continue;
    const n = p.nodes.get(idx.node);
    const tasks = n ? tasksOf(n) : [];
    const shots: Shot[] = idx.shots.map((s) => {
      if (s.dir) return { ...s, node: idx.node, dir: join(dir, s.dir), file: join(dir, s.file), ...(s.doc ? { doc: join(dir, s.doc) } : {}), ...(s.steps ? { steps: s.steps.map((t) => ({ ...t, file: join(dir, t.file) })) } : {}) };
      const at = join(dir, basename(s.file).replace(/\.png$/, ""));
      mkdirSync(at, { recursive: true });
      const move = (from: string, name: string) => {
        const to = join(at, name);
        if (existsSync(join(dir, from))) { copyFileSync(join(dir, from), to); rmSync(join(dir, from)); }
        return to;
      };
      const steps = (s.steps ?? []).map((t, k) => ({ ...t, file: move(t.file, `step-${String(k + 1).padStart(2, "0")}.png`) }));
      const file = move(s.file, "final.png");
      const typed = steps.flatMap((t) => /^type (“.*”) into (“.*”)$/.exec(t.action)?.slice(1, 3).map((x, i) => (i ? `into ${x}` : `typed ${x}`)).join(" ") ?? []);
      const w: WrittenScenario = {
        node: idx.node, test: s.test, text: tasks.find((t) => t.title === s.test)?.text, dir: at, file, doc: join(at, "README.md"),
        ok: s.ok ?? true, why: s.why ?? "it held when it was last performed", ...(s.data?.length || typed.length ? { data: s.data ?? typed } : {}),
        ...(steps.length ? { steps } : {}),
      };
      writeFileSync(w.doc, scenarioDoc(w));
      return { node: w.node, test: w.test, dir: at, file, doc: w.doc, ok: w.ok, why: w.why, ...(w.data ? { data: w.data } : {}), ...(w.steps ? { steps: w.steps } : {}) };
    });
    writeFileSync(f, JSON.stringify({ node: idx.node, shots: shots.map((s) => indexEntry(dir, s)) }, null, 2) + "\n");
    moved = true;
  }
  return moved;
}
