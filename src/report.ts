// The checks of a build, for a pull request's description: one collapsible
// section per node, each test with a check mark or a cross, and under it the
// screen it ended on (with the steps that led there) when an agent performed
// it in the app. `ail build --report` writes the build's results as JSON; this
// renders them, and keeps one section per project in a description.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import type { Affected } from "./affected.ts";
import type { CheckReport } from "./check.ts";
import { platformName, type CheckedEntry } from "./checked.ts";
import type { Project } from "./project.ts";
import { lockPath, readLock } from "./lock.ts";
import { isShotFile, legacyShotsDir, nodeShotsDir, readShotsIndex, scenarioBlock, type Shot } from "./shots.ts";
import type { TestResult } from "./verify.ts";

export interface BuildReport {
  ok: boolean; check: CheckReport | null; text: string;
  /** When the build reported only what a change affects (`--since`): what that was. */
  affected?: Affected;
  /** Affected nodes whose checks were not run again, since nothing they test changed since they last passed. */
  carried?: ({ node: string; /** Not affected, but checked by an earlier build of the change (`recheckedSince`). */ earlier?: boolean } & CheckedEntry)[];
  /** The commit the build ran on, and whether files were changed on top of it. */
  head?: string; dirty?: boolean;
}

/** Every build saves its results here, for `ail show checks`. */
export const lastReportPath = (p: Project) => join(p.root, ".ail", "last-build.json");

export const git = (cwd: string, ...args: string[]) => {
  const r = Bun.spawnSync(["git", ...args], { cwd, stdout: "pipe", stderr: "pipe" });
  return r.exitCode === 0 ? r.stdout.toString().trim() : null;
};

/** The commit a build runs on: HEAD, and whether the working tree differs from it. Taken before the build writes
 * anything, so its own output (proof screenshots, the lock file) never counts as a change it ran on. */
export function buildHead(p: Project): { head?: string; dirty?: boolean } {
  const head = git(p.root, "rev-parse", "HEAD");
  return head ? { head, dirty: !!git(p.root, "status", "--porcelain", "--", ".") } : {};
}

export function writeReport(file: string, r: BuildReport) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(r, null, 2));
}

export const readReport = (file: string): BuildReport => JSON.parse(readFileSync(file, "utf8"));

const OK = "✅", FAIL = "❌", WARN = "⚠️", AWAY = "⏭️";
/** A failure in one line, cut short: for the shortest form of the checks, where each scenario's README.md tells it whole. */
const oneLine = (s: string, max = 300) => { const t = s.trim().replace(/\s+/g, " "); return t.length > max ? t.slice(0, max - 1) + "…" : t; };
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const attr = (s: string) => esc(s).replace(/"/g, "&quot;");

interface Section {
  title: string; ok: boolean; tests: TestResult[]; problems: string[]; shots: Omit<Shot, "node">[]; note?: string;
  /** Scenarios no machine that built it could perform yet, what each needs, and the platforms that tried (the lock). */
  owed?: { test: string; needs: string }[]; on?: string[];
}

/**
 * Markdown for every check of a build. Screens are those just taken (`shots`,
 * under `outDir`), else the ones the build committed; with `outDir` and
 * `base` they are copied under `outDir` and linked as `<base>/<path>`, and
 * without them only the tests are listed.
 */
export function renderChecks(p: Project, r: BuildReport, opts: { shots?: Shot[]; outDir?: string; base?: string; link?: (file: string) => string | null; doc?: (file: string) => string | null; readmes?: boolean } = {}): string {
  const link = (file: string): string | null => {
    if (opts.link) return existsSync(file) ? opts.link(file) : null;
    if (!opts.outDir || !opts.base || !existsSync(file)) return null;
    let rel = relative(opts.outDir, file);
    if (rel.startsWith("..")) {
      // A committed screenshot: published next to the fresh ones.
      rel = relative(p.root, file);
      const dest = join(opts.outDir, rel);
      mkdirSync(dirname(dest), { recursive: true });
      copyFileSync(file, dest);
    }
    return `${opts.base.replace(/\/$/, "")}/${rel.split("\\").join("/")}`;
  };
  const fresh = (node: string) => (opts.shots ?? []).filter((s) => s.node === node);
  const committed = (node: string) => {
    const n = p.nodes.get(node);
    return (n && readShotsIndex(nodeShotsDir(p, n))?.shots) ?? [];
  };

  const sections: Section[] = [];
  let quiet = 0;
  // What is still owed comes from the lock, which adds up what every platform proved at the node's key.
  const lock = readLock(p);
  const owedOf = (node: string) => {
    const e = lock.checked?.[node];
    return e?.elsewhere?.length ? { owed: e.elsewhere, on: e.on ?? [] } : {};
  };
  for (const res of r.check?.verify.results ?? []) {
    const tests = res.checks.find((c) => c.kind === "tests");
    const problems = res.checks.filter((c) => !c.ok).map((c) => `${c.severity === "warning" ? WARN : FAIL} ${c.kind}: ${c.detail}`);
    if (!tests && !problems.length) { quiet++; continue; }
    const now = fresh(res.node);
    const shots = [...now, ...committed(res.node).filter((c) => !now.some((x) => x.test === c.test))];
    sections.push({ title: res.node, ok: res.ok, tests: tests?.tests ?? [], problems, shots, ...owedOf(res.node) });
  }
  // Checked before, for what they are now: their last passing results, with their committed screens.
  const before = "passed when last run; nothing it tests changed since, so it did not run again";
  const earlier = "passed in an earlier build of this change; nothing it tests changed since, so it did not run again";
  for (const c of r.carried ?? []) {
    // Only a block with screens says so; one without stays on the line of checks that passed with no screens.
    const shots = committed(c.node);
    if (c.tests?.length || shots.length || c.elsewhere?.length)
      sections.push({ title: c.node, ok: true, tests: (c.tests ?? []).map((name) => ({ name, ok: true })), problems: [], shots, note: shots.length ? (c.earlier ? earlier : before) : undefined, ...owedOf(c.node) });
  }

  // Each scenario that has screens is a block of its own: its README.md, with the steps, the test data and the screens.
  const readme = (shot: Omit<Shot, "node">) => (opts.readmes && opts.doc && shot.doc && existsSync(shot.doc) ? opts.doc(shot.doc) : null);
  const block = (shot: Omit<Shot, "node">) => {
    // With `readmes` (a description too long even without the steps' screens), a scenario is one line: a link to its
    // README.md, which tells it with every step, the test data and every screen.
    const page = readme(shot);
    if (page) return `- ${shot.ok === false ? FAIL : OK} [${esc(shot.test)}](${encodeURI(page)})${shot.steps?.length ? ` · ${shot.steps.length} step(s)` : ""}`;
    return scenarioBlock(shot, (f) => { const u = link(f); return u && encodeURI(u); }, "", { doc: opts.doc && ((f) => { const u = opts.doc!(f); return u && encodeURI(u); }) });
  };
  const out: string[] = [];
  const all = sections.flatMap((s) => s.tests);
  const passed = all.filter((t) => t.ok).length;
  const owed = sections.flatMap((s) => s.owed ?? []).length;
  const head = r.check ? `${passed} of ${all.length} test(s) passed in ${sections.length} check(s)` : "the spec has errors, so nothing was checked";
  out.push(`${r.ok ? OK : FAIL} **${head}**`, "");
  if (owed) out.push(`${AWAY} **${owed} scenario(s) not performed**: they need something no machine that built them has, such as another platform. They are listed under their checks, with what each needs; a build where that is performs them.`, "");
  const a = r.affected;
  if (a) out.push(a.everything
    ? `<sub>Every node is affected: since \`${esc(a.since)}\`, files no one node owns changed (${a.everything.slice(0, 3).map((f) => `\`${esc(f)}\``).join(", ")}${a.everything.length > 3 ? ", …" : ""}).</sub>`
    : a.nodes.length ? `<sub>Only what changed since \`${esc(a.since)}\` and what uses it: ${a.nodes.length} node(s).</sub>`
    : `<sub>Nothing changed since \`${esc(a.since)}\` reaches a node, so no tests ran; the spec and the build were still checked.</sub>`, "");
  const stood = (r.carried ?? []).filter((c) => !c.earlier).length, rechecked = (r.carried ?? []).filter((c) => c.earlier).length;
  if (stood) out.push(`<sub>${stood} of them did not run again: nothing they test changed since their checks last passed, so those results stand.</sub>`, "");
  if (rechecked) out.push(`<sub>${rechecked} more were checked by an earlier build of this change, which the change itself doesn't reach (checking a node again changes only the lock and its screenshots): their results stand, since nothing they test changed since.</sub>`, "");
  if (!r.check) out.push("```", r.text.trim(), "```", "");
  // A check that passed with nothing to look at needs no block of its own: those are named on one line, so the
  // section stays short enough to paste whole, screens included.
  const plain = (s: Section) => s.ok && !s.shots.length && !s.problems.length && !s.note && !s.owed?.length;
  for (const s of sections.filter((x) => !plain(x))) {
    const ran = s.tests.length ? ` — ${s.tests.filter((t) => t.ok).length}/${s.tests.length} passed` : "";
    const pics = `${s.shots.length ? ` · ${s.shots.length} screen(s)` : ""}${s.owed?.length ? ` · ${s.owed.length} not performed` : ""}`;
    // With `readmes`, a check is a line and a list of links: the README.md of each scenario tells its failure, so
    // nothing is embedded, and no HTML block, so every check fits and none is cut.
    const gap = opts.readmes ? [] : [""];
    if (opts.readmes) out.push(`**${s.ok ? OK : FAIL} ${esc(s.title)}**${ran}${pics}`, "");
    else out.push(`<details><summary>${s.ok ? OK : FAIL} <b>${esc(s.title)}</b>${ran}${pics}</summary>`, "");
    if (s.note) out.push(`<sub>${esc(s.note)}</sub>`, "");
    const told = opts.readmes && s.shots.some((x) => readme(x));
    for (const x of s.problems) {
      if (!opts.readmes) out.push("```", x.trim(), "```", "");
      else if (!told) out.push(`> ${esc(oneLine(x))}`, "");
    }
    const shown = new Set<string>();
    for (const t of s.tests) {
      const shot = s.shots.find((x) => x.test === t.name);
      if (shot && (link(shot.file) || readme(shot))) { shown.add(shot.test); out.push(block({ ...shot, ok: t.ok }), ...gap); }
      else out.push(`- ${t.ok ? OK : FAIL} ${esc(t.name)}`, ...gap);
    }
    // Screens whose test is not in this run's results (say, the tests didn't run, or it held on another platform):
    // still worth seeing.
    for (const shot of s.shots.filter((x) => !shown.has(x.test))) if (link(shot.file) || readme(shot)) out.push(block(shot), ...gap);
    const tried = s.on?.length ? ` (tried on ${s.on.map((x) => platformName(x)).join(", ")})` : "";
    for (const o of s.owed ?? []) out.push(`- ${AWAY} ${esc(o.test)} — not performed: needs ${esc(o.needs)}${tried}`, ...gap);
    out.push("", ...(opts.readmes ? [] : ["</details>"]));
  }
  const rest = sections.filter(plain);
  if (rest.length) out.push("", `${OK} Also passed, with no screens: ${rest.map((s) => `${esc(s.title)}${s.tests.length ? ` ${s.tests.length}/${s.tests.length}` : ""}`).join(" · ")}`);
  const tc = r.check?.verify.typecheck;
  if (tc) out.push("", `${tc.ok ? OK : FAIL} typecheck`, ...(tc.ok ? [] : ["", "```", tc.detail.trim(), "```"]));
  if (quiet) out.push("", `${OK} ${quiet} other node(s) built from the spec, importing only what they use (no tests of their own)`);
  return out.join("\n") + "\n";
}

// --- one section per project in a pull request's description -------------------

/** Which section of a description: the build's checks, or the map of the nodes a change touches. */
export type SectionKind = "checks" | "map";
const start = (project: string, kind: SectionKind = "checks") => `<!-- ail-${kind}:${project} -->`;
const end = (project: string, kind: SectionKind = "checks") => `<!-- /ail-${kind}:${project} -->`;

/** The description with this project's section replaced, or added: a map just before the project's checks, else at the end. */
export function upsertSection(body: string, project: string, section: string, kind: SectionKind = "checks"): string {
  const s = start(project, kind), e = end(project, kind);
  const block = `${s}\n${section.trim()}\n${e}`;
  const i = body.indexOf(s), j = body.indexOf(e, i);
  if (i >= 0 && j >= 0) return body.slice(0, i) + block + body.slice(j + e.length);
  const checks = kind === "map" ? body.indexOf(start(project, "checks")) : -1;
  if (checks >= 0) return body.slice(0, checks) + block + "\n\n" + body.slice(checks);
  return `${body.trimEnd()}${body.trim() ? "\n\n" : ""}${block}\n`;
}

/** Whether the description holds exactly this section for the project. */
export const hasSection = (body: string, project: string, section: string, kind: SectionKind = "checks") =>
  body.includes(`${start(project, kind)}\n${section.trim()}\n${end(project, kind)}`);

/** A section for a description, cut short to fit GitHub's limit alongside the rest. */
export function sectionFor(project: string, checks: string, max = 30000): string {
  let text = `### AIL checks · \`${project}\`\n\n${checks.trim()}`;
  if (text.length <= max) return text;
  // Cut after the last whole check: a top-level <details> block (a scenario's block nests in its check's) that ends in time.
  let depth = 0, cut = text.indexOf("<details>");
  for (const m of text.matchAll(/<\/?details>/g)) {
    if (m.index! + m[0].length > max) break;
    depth += m[0] === "<details>" ? 1 : -1;
    if (depth === 0 && m[0] === "</details>") cut = m.index! + m[0].length;
  }
  return text.slice(0, cut < 0 ? max : cut).trimEnd() + "\n\n_Cut short: the rest is in each scenario's README.md, in its node's shots/._";
}

// --- for agents: the section, from the last build, linked to the pushed commit ---

/** Where a committed file can be seen on GitHub, at a commit; null when origin isn't on GitHub. `raw` links the file itself (for images). */
/** The longest link a description gets, where it can be helped: a longer one is shown as code by some hosts. */
export const MAX_LINK = 150;

export function githubLink(p: Project, sha: string, raw = true): ((file: string) => string) | null {
  const origin = git(p.root, "remote", "get-url", "origin") ?? "";
  const m = /github\.com[:/]([^/]+)\/(.+?)(?:\.git)?\/?$/.exec(origin.replace(/^https?:\/\/[^@/]*@/, "https://"));
  const top = git(p.root, "rev-parse", "--show-toplevel");
  if (!m || !top) return null;
  // Twelve hex digits name the commit as surely, and keep a long section's links short (some hosts refuse a
  // description with many long links).
  const at = /^[0-9a-f]{40}$/.test(sha) ? sha.slice(0, 12) : sha;
  const url = (kind: string, path: string) => `https://github.com/${m[1]}/${m[2]}/${kind}/${at}/${path}`;
  return (file) => {
    const path = relative(top, file).split("\\").join("/");
    if (raw) return `${url("blob", path)}?raw=true`;
    const page = url("blob", path);
    if (page.length < MAX_LINK) return page;
    // Too long, and some hosts write the link as code instead of a link (Claude Code's GitHub writes do, from 150
    // characters): the folder instead, which GitHub shows with its README.md (a scenario's) or lists the spec file in;
    // still too long (a deep node with long scenario names), the nearest folder above it whose link is short enough,
    // such as the node's shots/, which lists every scenario's folder.
    const folders = path.split("/").slice(0, -1);
    for (let n = folders.length; n > 0; n--) {
      const folder = url("tree", folders.slice(0, n).join("/"));
      if (folder.length < MAX_LINK) return folder;
    }
    return page;
  };
}

/** The project's name in a description's markers: its folder in the repository. */
export function projectKey(p: Project): string {
  const top = git(p.root, "rev-parse", "--show-toplevel");
  return (top && relative(top, p.root).split("\\").join("/")) || ".";
}

/**
 * The checks of the last build, as a section for a pull request's
 * description, between its project's markers (so a later build's section
 * replaces it). Screens link to the committed screenshots at the
 * commit the build ran on, which must be pushed for them to show.
 */
/**
 * What a build writes and the person then commits: the proof screenshots (beside the spec, and the old
 * checks/shots/ they move out of) and the lock file. `file` is relative to the project.
 */
function isBuildOutput(p: Project, file: string): boolean {
  const rel = (f: string) => relative(p.root, f).split("\\").join("/");
  const lock = rel(lockPath(p)), legacy = rel(legacyShotsDir(p));
  return file === lock || file.startsWith(legacy + "/") || isShotFile(p, file);
}

/**
 * The commit that holds the screenshots of a build that ran on `head`: the last of the commits right after `head` that
 * hold only the build's own output (committed as the skill says), else `head`. Commits after those (a spec change, say)
 * don't move it back to `head`, which may not hold the screenshots at all: the links would lead nowhere.
 */
export function screensCommit(p: Project, head: string): string {
  const now = git(p.root, "rev-parse", "HEAD");
  if (!now || now === head || git(p.root, "merge-base", "--is-ancestor", head, now) === null) return head;
  const after = git(p.root, "rev-list", "--reverse", "--first-parent", `${head}..${now}`);
  if (!after) return head;
  let at = head;
  for (const c of after.split("\n").filter(Boolean)) {
    const changed = git(p.root, "diff", "--name-only", "--relative", at, c, "--", ".");
    if (changed === null || !changed.split("\n").filter(Boolean).every((f) => isBuildOutput(p, f))) break;
    at = c;
  }
  return at;
}

/** Whether any of the build's own output is not committed yet. */
function uncommittedOutputs(p: Project): boolean {
  // -z: paths as they are, never quoted; a rename lists both paths.
  const r = Bun.spawnSync(["git", "status", "--porcelain", "-z", "--untracked-files=all", "--", "."], { cwd: p.root, stdout: "pipe", stderr: "pipe" });
  if (r.exitCode !== 0) return false;
  const base = relative(git(p.root, "rev-parse", "--show-toplevel") ?? p.root, p.root).split("\\").join("/");
  const entries = r.stdout.toString().split("\0");
  const paths: string[] = [];
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i]!;
    if (e.length < 4) continue;
    paths.push(e.slice(3));
    if (e[0] === "R" || e[0] === "C") paths.push(entries[++i] ?? ""); // the path it was renamed or copied from
  }
  return paths.filter(Boolean).some((f) => isBuildOutput(p, base && f.startsWith(base + "/") ? f.slice(base.length + 1) : f));
}

const page0 = (p: Project, at?: string) => (at ? githubLink(p, at, false) : null);

export function prSection(p: Project, opts: { links?: boolean } = {}): string {
  const file = lastReportPath(p);
  if (!existsSync(file)) throw new Error("no build to show: run `ail build` first (`/ail:build`); its results are what this shows");
  const r = readReport(file);
  const notes: string[] = [];
  const at = r.head ? screensCommit(p, r.head) : undefined;
  const link = at ? githubLink(p, at) : null;
  if (!r.head) notes.push("not a git repository, so screens are not linked");
  else if (!link) notes.push("origin is not on GitHub, so screens are not linked");
  if (r.dirty) notes.push("the build ran on uncommitted changes: commit them, push, and build again, so the screens linked are the ones checked");
  else if (r.head && uncommittedOutputs(p)) notes.push("the screenshots the build took are not committed: commit and push them, or their links won't show");
  else if (at && !git(p.root, "branch", "-r", "--contains", at)) notes.push(`commit ${at.slice(0, 12)} is not pushed yet: push it, or its screens won't show`);
  const key = projectKey(p);
  // `links`: the shortest form at once, for a host that refuses a long description or one with many links or images.
  let body = renderChecks(p, r, { link: link ?? (() => null), ...(opts.links && page0(p, at) ? { doc: page0(p, at)!, readmes: true } : {}) });
  // Too long for a description with every step's screen: each scenario lists its steps and links its README for them.
  const page = page0(p, at);
  const fits = (b: string) => sectionFor(key, b) === `### AIL checks · \`${key}\`\n\n${b.trim()}`;
  if (!opts.links && !fits(body) && page) body = renderChecks(p, r, { link: link ?? (() => null), doc: page });
  // Still too long: each scenario is a link to its README.md, the proof with its steps and screens.
  if (!fits(body) && page) body = renderChecks(p, r, { link: link ?? (() => null), doc: page, readmes: true });
  const section = upsertSection("", key, sectionFor(key, body)).trim();
  return (notes.length ? notes.map((n) => `! ${n}`).join("\n") + "\n\n" : "") + section + "\n";
}
