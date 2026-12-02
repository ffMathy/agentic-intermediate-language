// A node's checks run only when something they test changed since they last passed.
import { expect, test } from "bun:test";
import { appendFileSync, cpSync, mkdtempSync, readFileSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build } from "../src/build.ts";
import { changedSinceChecked, checkKeys } from "../src/checked.ts";
import { readLock, writeLock } from "../src/lock.ts";
import { loadProject, type Project } from "../src/project.ts";
import { KATA, withLegacyRules } from "./helpers.ts";

/** The kata in a fresh git repository, at one commit, with its dependencies linked. */
function repo(setup?: (dir: string) => void): string {
  const dir = mkdtempSync(join(tmpdir(), "ail-checked-"));
  cpSync(KATA, dir, { recursive: true, filter: (f) => !f.includes("node_modules") && !f.includes("/.ail") });
  setup?.(dir);
  symlinkSync(join(KATA, "node_modules"), join(dir, "node_modules"));
  const git = (...a: string[]) => Bun.spawnSync(["git", ...a], { cwd: dir, stdout: "pipe", stderr: "pipe" });
  git("init", "-q");
  Bun.write(join(dir, ".gitignore"), "node_modules\n.ail/\n");
  git("add", "-A");
  git("-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "base");
  return dir;
}

/** The lock with every node recorded as checked at its current key. */
function allChecked(p: Project) {
  const keys = checkKeys(p)!;
  const lock = readLock(p);
  lock.checked = Object.fromEntries([...keys].map(([node, key]) => [node, { key }]));
  writeLock(p, lock);
  return keys;
}

test("every node needs its checks run until they have passed once", () => {
  const p = loadProject(repo());
  const keys = checkKeys(p)!;
  expect(changedSinceChecked(keys, readLock(p)).length).toBe(p.ordered.length);
});

test("nothing changed since the checks passed: nothing runs, the lock and the screenshots a build writes included", () => {
  const dir = repo();
  const p = loadProject(dir);
  allChecked(p);
  // Writing the lock (as recording does) and the screenshots is not a change to anything checked.
  appendFileSync(join(dir, "ail.lock.json"), "\n");
  expect(changedSinceChecked(checkKeys(loadProject(dir))!, readLock(p))).toEqual([]);
});

test("a node's check changed: that node runs again, and the end-to-end checks that reach it; not the nodes that use it", () => {
  const dir = repo();
  allChecked(loadProject(dir));
  appendFileSync(join(dir, "checks/ui/text/text.test.tsx"), "\n// a new case\n");
  const p = loadProject(dir);
  const run = changedSinceChecked(checkKeys(p)!, readLock(p));
  // PlayAGame has an end-to-end check, which runs the whole app; StatusLine, BoardView and TicTacToe use Text by its contract.
  expect(run.sort()).toEqual(["PlayAGame", "Text"]);
});

test("a node's code changed: the nodes that use it see only its contract, so they don't run again", () => {
  const dir = repo();
  allChecked(loadProject(dir));
  appendFileSync(join(dir, "src/gen/engine/rules/rules.ts"), "\n");
  const p = loadProject(dir);
  expect(changedSinceChecked(checkKeys(p)!, readLock(p)).sort()).toEqual(["PlayAGame", "Rules"]);
});

test("a node's contract changed: the nodes that use it run again, not those above them", () => {
  const dir = repo();
  allChecked(loadProject(dir));
  const spec = join(dir, "ail/engine/rules/rules.ail.md");
  Bun.write(spec, readFileSync(spec, "utf8").replace("otherwise → playing", "otherwise → playing, always"));
  const p = loadProject(dir);
  expect(changedSinceChecked(checkKeys(p)!, readLock(p)).sort()).toEqual(["ComputerPlayer", "GameReducer", "PlayAGame", "Rules"]);
});

test("a why changed: it is intent, and nothing runs again", () => {
  const dir = repo();
  allChecked(loadProject(dir));
  const spec = join(dir, "ail/engine/rules/rules.ail.md");
  Bun.write(spec, readFileSync(spec, "utf8").replace("The one definition of a win and a draw.", "The one definition of a win, and of a draw."));
  const p = loadProject(dir);
  expect(changedSinceChecked(checkKeys(p)!, readLock(p))).toEqual([]);
});

test("a token's value changed: only the nodes that use it run again", () => {
  const dir = repo();
  allChecked(loadProject(dir));
  const root = join(dir, "ail/tictactoe.ail.md");
  const text = readFileSync(root, "utf8");
  expect(text).toMatch(/color\.player\.x=#[0-9a-fA-F]+/);
  Bun.write(root, text.replace(/color\.player\.x=#[0-9a-fA-F]+/, "color.player.x=#000001"));
  const p = loadProject(dir);
  expect(changedSinceChecked(checkKeys(p)!, readLock(p)).sort()).toEqual(["BoardView", "PlayAGame", "StatusLine"]);
});

test("how checks are run changed: every node's checks run again", () => {
  const dir = repo();
  allChecked(loadProject(dir));
  const root = join(dir, "ail/tictactoe.ail.md");
  Bun.write(root, readFileSync(root, "utf8").replace(/target\n/, "target\n  checks.harness  a harness that runs the app\n"));
  const p = loadProject(dir);
  expect(changedSinceChecked(checkKeys(p)!, readLock(p)).length).toBe(p.ordered.length);
});

test("a blank line in a spec is no change: only a change of meaning runs a node's checks again", () => {
  const dir = repo();
  allChecked(loadProject(dir));
  appendFileSync(join(dir, "ail/engine/rules/rules.ail.md"), "\n");
  const p = loadProject(dir);
  expect(changedSinceChecked(checkKeys(p)!, readLock(p))).toEqual([]);
});

test("a node's spec changed: it and what uses it run again, not the nodes beside it", () => {
  const dir = repo();
  allChecked(loadProject(dir));
  const spec = join(dir, "ail/engine/rules/rules.ail.md");
  Bun.write(spec, readFileSync(spec, "utf8").replace("rows top to bottom", "rows from the top to the bottom"));
  const p = loadProject(dir);
  const run = changedSinceChecked(checkKeys(p)!, readLock(p));
  expect(run).toContain("Rules");
  expect(run).not.toContain("Button");
});

test("a file no one node owns changed (the app's own code, the config): everything runs again", () => {
  const dir = repo();
  allChecked(loadProject(dir));
  appendFileSync(join(dir, "index.html"), "\n<!-- x -->\n");
  const p = loadProject(dir);
  expect(changedSinceChecked(checkKeys(p)!, readLock(p)).length).toBe(p.ordered.length);
});

test("code a node's sources names changed: it and what uses it run again, not everything", () => {
  const dir = repo(withLegacyRules);
  allChecked(loadProject(dir));
  appendFileSync(join(dir, "legacy/engine/rules.js"), "export const MORE = 1;\n");
  const p = loadProject(dir);
  const run = changedSinceChecked(checkKeys(p)!, readLock(p));
  expect(run).toContain("Rules");
  expect(run).not.toContain("Button");
  expect(run.length).toBeLessThan(p.ordered.length);
});

test("the project's documentation changed: nothing runs again", () => {
  const dir = repo();
  allChecked(loadProject(dir));
  appendFileSync(join(dir, "README.md"), "\nMore words.\n");
  const p = loadProject(dir);
  expect(changedSinceChecked(checkKeys(p)!, readLock(p))).toEqual([]);
});

test("outside a git repository there is no telling what changed: every check runs, and none is recorded", () => {
  const dir = mkdtempSync(join(tmpdir(), "ail-checked-nogit-"));
  cpSync(KATA, dir, { recursive: true, filter: (f) => !f.includes("node_modules") && !f.includes("/.ail") });
  expect(checkKeys(loadProject(dir))).toBeNull();
});

test("a build records what passed, and the next build runs nothing until something changes", async () => {
  const dir = repo();
  const first = await build(loadProject(dir), { look: false, models: ["command:false"] });
  expect(first.ok).toBe(true);
  const p = loadProject(dir);
  expect(Object.keys(readLock(p).checked ?? {}).length).toBe(p.ordered.length);
  expect(readLock(p).checked?.Rules?.tests?.length).toBeGreaterThan(0);

  const second = await build(loadProject(dir), { look: false, models: ["command:false"] });
  expect(second.ok).toBe(true);
  expect(second.text).toContain("none ran: nothing changed since they last passed");
  expect(second.check?.verify.results).toEqual([]);
  expect(second.e2e).toBeUndefined();

  appendFileSync(join(dir, "checks/engine/computer-player/computer-player.test.ts"), "\n// a new case\n");
  const third = await build(loadProject(dir), { look: false, models: ["command:false"] });
  expect(third.ok).toBe(true);
  const ran = third.check?.verify.results.map((r) => r.node);
  expect(ran).toContain("ComputerPlayer");
  expect(ran).not.toContain("Rules");
  expect(ran).not.toContain("Button");
  expect(third.text).toContain("unchanged, not run again");
}, 300_000);

test("--report, as the Action reads it, carries what a change affects and the last passing results of unchanged nodes", async () => {
  const dir = repo();
  // A change that reaches everything, committed: the next build checks it all, and records it.
  appendFileSync(join(dir, "index.html"), "\n<!-- x -->\n");
  const git = (...a: string[]) => Bun.spawnSync(["git", ...a], { cwd: dir, stdout: "pipe", stderr: "pipe" });
  git("add", "-A");
  git("-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "change");
  expect((await build(loadProject(dir), { look: false, models: ["command:false"] })).ok).toBe(true);

  // The pull request's run: everything is affected since the base, and nothing changed since it passed.
  const { main } = await import("../src/cli.ts");
  const { readReport, renderChecks } = await import("../src/report.ts");
  const file = join(dir, ".ail", "pr-report.json");
  const log = console.log;
  console.log = () => {};
  try { expect(await main(["build", "--root", dir, "--no-look", "--since", "HEAD~1", "--report", file])).toBe(0); } finally { console.log = log; }
  const r = readReport(file);
  expect(r.affected?.everything).toEqual(["index.html"]);
  expect(r.check?.verify.results).toEqual([]);
  expect(r.carried?.map((c) => c.node)).toContain("ComputerPlayer");
  const out = renderChecks(loadProject(dir), r);
  expect(out).toContain("did not run again");
  expect(out).not.toContain("0 of 0 test(s)");
}, 300_000);

test("a node whose screenshots could not be taken is not recorded as checked, though its tests passed", async () => {
  const { recordChecked } = await import("../src/build.ts");
  const dir = repo();
  const p = loadProject(dir);
  // The kata's own lock records its checks: start from none.
  const lock = readLock(p);
  delete lock.checked;
  writeLock(p, lock);
  const keys = checkKeys(p)!;
  const passed = (node: string) => ({ node, ok: true, checks: [{ kind: "tests", ok: true, severity: "error" as const, detail: "", tests: [{ name: "a case", ok: true }] }] });
  const report = { ok: true, glue: [], unjudged: [], lint: [], plan: [], verify: { results: [passed("Rules"), passed("Button")], typecheck: null, ok: true } };
  recordChecked(p, keys, ["Rules", "Button"], report, undefined, [], new Set(["Button"]));
  const checked = readLock(loadProject(dir)).checked ?? {};
  expect(checked.Rules?.key).toBe(keys.get("Rules")!);
  expect(checked.Button).toBeUndefined();
});
