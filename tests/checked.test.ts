// A node's checks run only when something they test changed since they last passed.
import { expect, test } from "bun:test";
import { appendFileSync, cpSync, mkdirSync, mkdtempSync, readFileSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build } from "../src/build.ts";
import { changedSinceChecked, checkKeys } from "../src/checked.ts";
import { readLock, writeLock } from "../src/lock.ts";
import { agentVerified, loadProject, type Project } from "../src/project.ts";
import { KATA, mockFile, withLegacyRules } from "./helpers.ts";

/** The kata in a fresh git repository, at one commit, with its dependencies linked. */
function repo(setup?: (dir: string) => void): string {
  const dir = mkdtempSync(join(tmpdir(), "ail-checked-"));
  cpSync(KATA, dir, { recursive: true, filter: (f) => !f.includes("node_modules") && !f.includes("/.ail") });
  setup?.(dir);
  symlinkSync(join(KATA, "node_modules"), join(dir, "node_modules"));
  const git = (...a: string[]) => Bun.spawnSync(["git", ...a], { cwd: dir, stdout: "pipe", stderr: "pipe" });
  git("init", "-q");
  // Ignored for git, without a file in the project: a new file no node owns would change every node's key.
  Bun.write(join(dir, ".git", "info", "exclude"), "node_modules\n.ail/\n");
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
  const lock = readLock(p);
  delete lock.checked;
  writeLock(p, lock);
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

test("a node's check changed: that node runs again, and the nodes an agent performs in the app that reach it", () => {
  const dir = repo();
  allChecked(loadProject(dir));
  appendFileSync(join(dir, "checks/engine/computer-player/computer-player.test.ts"), "\n// a new case\n");
  const p = loadProject(dir);
  const run = changedSinceChecked(checkKeys(p)!, readLock(p));
  // An agent performs PlayAGame in the whole app, which plays against ComputerPlayer; Rules is below it, and Text beside it.
  expect(run).toContain("ComputerPlayer");
  expect(run).toContain("PlayAGame");
  expect(run).not.toContain("Rules");
  expect(run).not.toContain("Text");
});

test("a node's code changed: the nodes that use it see only its contract, so they don't run again; those an agent performs in the app do", () => {
  const dir = repo();
  allChecked(loadProject(dir));
  appendFileSync(join(dir, "src/gen/engine/rules/rules.ts"), "\n");
  const p = loadProject(dir);
  expect(changedSinceChecked(checkKeys(p)!, readLock(p)).sort()).toEqual(["App", "PlayAGame", "Rules", "WatchADemo"]);
});

test("a node's contract changed: the nodes that use it run again, not those above them", () => {
  const dir = repo();
  allChecked(loadProject(dir));
  const spec = join(dir, "ail/engine/rules/rules.ail.md");
  Bun.write(spec, readFileSync(spec, "utf8").replace("otherwise → playing", "otherwise → playing, always"));
  const p = loadProject(dir);
  expect(changedSinceChecked(checkKeys(p)!, readLock(p)).sort()).toEqual(["App", "ComputerPlayer", "GameReducer", "PlayAGame", "Rules", "WatchADemo"]);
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
  expect(changedSinceChecked(checkKeys(p)!, readLock(p)).sort()).toEqual(["App", "BoardView", "PlayAGame", "StatusLine", "WatchADemo"]);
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

/** An agent, as the mock plays it, for whom every scenario of the nodes it performs holds. */
function agent(dir: string): string {
  const p = loadProject(dir);
  mkdirSync(join(dir, ".ail"), { recursive: true });
  return `mock:${mockFile(join(dir, ".ail"), Object.fromEntries(p.ordered.filter(agentVerified).map((n) => [`${n.name}#perform`, ['{"do": "done", "pass": true, "why": "it holds"}']])))}`;
}

test("a build records what passed, and the next build runs nothing until something changes", async () => {
  const dir = repo();
  const first = await build(loadProject(dir), { models: [agent(dir)] });
  expect(first.ok).toBe(true);
  const p = loadProject(dir);
  expect(Object.keys(readLock(p).checked ?? {}).length).toBe(p.ordered.length);
  expect(readLock(p).checked?.Rules?.tests?.length).toBeGreaterThan(0);

  const second = await build(loadProject(dir), { models: [agent(dir)] });
  expect(second.ok).toBe(true);
  expect(second.text).toContain("none ran: nothing changed since they last passed");
  expect(second.check?.verify.results).toEqual([]);

  appendFileSync(join(dir, "checks/engine/computer-player/computer-player.test.ts"), "\n// a new case\n");
  const third = await build(loadProject(dir), { models: [agent(dir)] });
  expect(third.ok).toBe(true);
  const ran = third.check?.verify.results.map((r) => r.node);
  expect(ran).toContain("ComputerPlayer");
  expect(ran).not.toContain("Rules");
  expect(ran).not.toContain("Button");
  expect(third.text).toContain("unchanged, not run again");
  // The nodes an agent performs in the app that plays with it ran again too: no model but the agent's was needed.
  expect(ran).toContain("PlayAGame");
}, 300_000);

test("--report, as the Action reads it, carries what a change affects and the last passing results of unchanged nodes", async () => {
  const dir = repo();
  // A change that reaches everything, committed: the next build checks it all, and records it.
  appendFileSync(join(dir, "index.html"), "\n<!-- x -->\n");
  const git = (...a: string[]) => Bun.spawnSync(["git", ...a], { cwd: dir, stdout: "pipe", stderr: "pipe" });
  git("add", "-A");
  git("-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "change");
  // Checked again since, as a build with a model records it.
  const lock = readLock(loadProject(dir));
  for (const [node, key] of checkKeys(loadProject(dir))!) lock.checked![node] = { ...lock.checked![node], key };
  writeLock(loadProject(dir), lock);

  // The pull request's run: everything is affected since the base, and nothing changed since it passed.
  const { main } = await import("../src/cli.ts");
  const { readReport, renderChecks } = await import("../src/report.ts");
  const file = join(dir, ".ail", "pr-report.json");
  const log = console.log;
  console.log = () => {};
  try { expect(await main(["build", "--root", dir, "--since", "HEAD~1", "--report", file])).toBe(0); } finally { console.log = log; }
  const r = readReport(file);
  expect(r.affected?.everything).toEqual(["index.html"]);
  expect(r.check?.verify.results).toEqual([]);
  expect(r.carried?.map((c) => c.node)).toContain("ComputerPlayer");
  const out = renderChecks(loadProject(dir), r);
  expect(out).toContain("did not run again");
  expect(out).not.toContain("0 of 0 test(s)");
}, 300_000);

test("a node whose screens were not judged against its look is not recorded as checked, though its scenarios held", async () => {
  const { recordChecked } = await import("../src/build.ts");
  const dir = repo();
  const p = loadProject(dir);
  // The kata's own lock records its checks: start from none.
  const lock = readLock(p);
  delete lock.checked;
  writeLock(p, lock);
  const keys = checkKeys(p)!;
  const passed = (node: string) => ({ node, ok: true, checks: [{ kind: "tests", ok: true, severity: "error" as const, detail: "", tests: [{ name: "a case", ok: true }] }] });
  const report = { ok: true, glue: [], lint: [], plan: [], verify: { results: [passed("Rules"), passed("Button")], typecheck: null, ok: true } };
  recordChecked(p, keys, ["Rules", "Button"], report, [], new Set(["Button"]));
  const checked = readLock(loadProject(dir)).checked ?? {};
  expect(checked.Rules?.key).toBe(keys.get("Rules")!);
  expect(checked.Button).toBeUndefined();
});

test("scenarios left for elsewhere add up across platforms: a platform not yet tried performs the node again", async () => {
  const { mergeChecked } = await import("../src/checked.ts");
  const keys = new Map([["Paste", "k1"], ["Tray", "k1"]]);
  // Linux performed Paste but left "keeps formats" for Windows.
  const linux = mergeChecked(undefined, { key: "k1", tests: ["plain text"], elsewhere: [{ test: "keeps formats", needs: "Windows" }] }, "linux");
  expect(linux).toEqual({ key: "k1", tests: ["plain text"], elsewhere: [{ test: "keeps formats", needs: "Windows" }], on: ["linux"] });
  const lock = { version: 1, nodes: {}, glue: {}, checked: { Paste: linux, Tray: { key: "k1" } } } as unknown as Parameters<typeof changedSinceChecked>[1];
  expect(changedSinceChecked(keys, lock, "linux")).toEqual([]);
  expect(changedSinceChecked(keys, lock, "win32")).toEqual(["Paste"]);
  // Windows performed it: nothing is owed, and Linux's results stand beside Windows'.
  const both = mergeChecked(linux, { key: "k1", tests: ["keeps formats", "plain text"] }, "win32");
  expect(both).toEqual({ key: "k1", tests: ["keeps formats", "plain text"] });
  // Windows couldn't either: it is still owed, and both have tried.
  expect(mergeChecked(linux, { key: "k1", tests: ["plain text"], elsewhere: [{ test: "keeps formats", needs: "Windows, in a Remote Desktop session" }] }, "win32"))
    .toEqual({ key: "k1", tests: ["plain text"], elsewhere: [{ test: "keeps formats", needs: "Windows, in a Remote Desktop session" }], on: ["linux", "win32"] });
  // The spec changed since: what held before is not carried.
  expect(mergeChecked(both, { key: "k2", tests: ["plain text"], elsewhere: [{ test: "keeps formats", needs: "Windows" }] }, "linux"))
    .toEqual({ key: "k2", tests: ["plain text"], elsewhere: [{ test: "keeps formats", needs: "Windows" }], on: ["linux"] });
});

test("owed checks: a node never checked, or changed since its checks passed; `ail owed` fails on them, without a model", async () => {
  const { owedChecks } = await import("../src/checked.ts");
  const dir = repo();
  const p = loadProject(dir);
  allChecked(p);
  expect(owedChecks(loadProject(dir))).toEqual([]);
  const lock = readLock(p);
  delete lock.checked!.Rules;
  writeLock(p, lock);
  appendFileSync(join(dir, "checks/engine/computer-player/computer-player.test.ts"), "\n// a new case\n");
  const owed = owedChecks(loadProject(dir))!;
  expect(owed).toContainEqual({ node: "Rules", why: "never checked" });
  expect(owed).toContainEqual({ node: "ComputerPlayer", why: "changed since its checks passed" });
  expect(owed.some((o) => o.node === "Text")).toBe(false);

  const { main } = await import("../src/cli.ts");
  const out: string[] = [];
  const log = console.log;
  console.log = (s: string) => out.push(s);
  try { expect(await main(["owed", "--root", dir])).toBe(1); } finally { console.log = log; }
  expect(out.join("\n")).toContain("Rules: never checked");
});

test("a build for a change says which checks are owed beyond what the change affects", async () => {
  const dir = repo();
  const p = loadProject(dir);
  allChecked(p);
  const lock = readLock(p);
  delete lock.checked!.Rules;
  writeLock(p, lock);
  const r = await build(loadProject(dir), { since: "HEAD", models: [`mock:${mockFile(mkdtempSync(join(tmpdir(), "ail-mock-")), {})}`] });
  expect(r.text).toContain("! owed     1 node(s) outside what this change affects have checks that haven't passed for what they are now; `ail build` without --since runs them");
  expect(r.text).toContain("    Rules: never checked");
}, 300_000);

test("a build for a change reports the nodes an earlier build of the change checked, though the change doesn't reach them", async () => {
  const dir = repo();
  const git = (...a: string[]) => Bun.spawnSync(["git", ...a], { cwd: dir, stdout: "pipe", stderr: "pipe" });
  const commit = (m: string) => { git("add", "-A"); git("-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", m); };
  // The base: every node checked but ComputerPlayer, whose checks are owed there.
  const p = loadProject(dir);
  const keys = allChecked(p);
  const lock = readLock(p);
  delete lock.checked!.ComputerPlayer;
  writeLock(p, lock);
  commit("base");
  // An earlier build of the change checked ComputerPlayer: only the lock changed.
  const again = readLock(loadProject(dir));
  again.checked!.ComputerPlayer = { key: keys.get("ComputerPlayer")!, tests: ["a case"] };
  writeLock(loadProject(dir), again);
  commit("check ComputerPlayer");

  const { recheckedSince } = await import("../src/checked.ts");
  expect(recheckedSince(loadProject(dir), "HEAD~1")).toEqual(["ComputerPlayer"]);
  expect(recheckedSince(loadProject(dir), "no-such-ref")).toEqual([]);

  // The last build of the change ran nothing (nothing it reaches changed), and still reports ComputerPlayer.
  const r = await build(loadProject(dir), { since: "HEAD~1", models: [`mock:${mockFile(mkdtempSync(join(tmpdir(), "ail-mock-")), {})}`] });
  expect(r.report!.affected?.nodes).toEqual([]);
  expect(r.report!.check?.verify.results).toEqual([]);
  expect(r.report!.carried).toEqual([{ node: "ComputerPlayer", key: keys.get("ComputerPlayer")!, tests: ["a case"], earlier: true }]);
  const { renderChecks } = await import("../src/report.ts");
  const out = renderChecks(loadProject(dir), r.report!);
  expect(out).toContain("1 of 1 test(s) passed in 1 check(s)");
  expect(out).toContain("1 more were checked by an earlier build of this change");

  // Changed since that build: its pass no longer stands, so it isn't reported, and it is owed.
  appendFileSync(join(dir, "checks/engine/computer-player/computer-player.test.ts"), "\n// a new case\n");
  expect(recheckedSince(loadProject(dir), "HEAD~1")).toEqual([]);
}, 300_000);
