// The harness that starts and drives an app for agents reaches no node: its smoke check proves it. Time is ail's to
// move where the app has a clock. An agent reads what the app's notes say about it. And lint points out what an agent
// would check slowly, or not at all.
import { afterAll, beforeAll, expect, test } from "bun:test";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { affectedNodes, formatAffected } from "../src/affected.ts";
import { smokeOnly } from "../src/agent.ts";
import { checkKeys, owedChecks, upgradeChecked } from "../src/checked.ts";
import { clockStep, parseDuration, parseTime } from "../src/clock.ts";
import { harnessKeys, owedHarness } from "../src/harness.ts";
import { specHash } from "../src/hash.ts";
import { lint } from "../src/lint.ts";
import { readLock, writeLock } from "../src/lock.ts";
import { describe as say, performScenario, performTask, tasksOf } from "../src/perform.ts";
import { agentVerified, loadProject } from "../src/project.ts";
import type { CompletionRequest, Provider } from "../src/providers/index.ts";
import { KATA, load, specFile, tempProject } from "./helpers.ts";

const git = (dir: string, ...a: string[]) => Bun.spawnSync(["git", ...a], { cwd: dir, stdout: "pipe", stderr: "pipe" });
const commit = (dir: string) => { git(dir, "add", "-A"); git(dir, "-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "c"); };
const config = (dir: string) => existsSync(join(dir, "ail.config.json")) ? JSON.parse(readFileSync(join(dir, "ail.config.json"), "utf8")) : {};
const setConfig = (dir: string, edit: (c: any) => void) => { const c = config(dir); edit(c); writeFileSync(join(dir, "ail.config.json"), JSON.stringify(c, null, 2) + "\n"); };

/** The kata in a fresh git repository, with a harness: a script that starts it, named by run.app.harness. */
function kata(smoke: string | null = "true"): string {
  const dir = mkdtempSync(join(tmpdir(), "ail-harness-"));
  cpSync(KATA, dir, { recursive: true, filter: (f) => !f.includes("node_modules") && !f.includes("/.ail") });
  symlinkSync(join(KATA, "node_modules"), join(dir, "node_modules"));
  mkdirSync(join(dir, "scripts"));
  writeFileSync(join(dir, "scripts", "live.sh"), "#!/bin/sh\nexec bun --port=4173 ./index.html\n");
  setConfig(dir, (c) => { c.run.app.harness = ["scripts/**"]; if (smoke) c.run.app.smoke = smoke; });
  git(dir, "init", "-q");
  writeFileSync(join(dir, ".git", "info", "exclude"), "node_modules\n.ail/\n");
  commit(dir);
  return dir;
}

const changedKeys = (a: Map<string, string>, b: Map<string, string>) => [...a].filter(([n, k]) => b.get(n) !== k).map(([n]) => n).sort();

test("a change to the harness, or to how the app is run, reaches no node's checks: it owes the smoke check", () => {
  const dir = kata();
  const before = checkKeys(loadProject(dir))!;
  expect(owedHarness(loadProject(dir)).map((h) => h.app)).toEqual(["app"]);
  writeFileSync(join(dir, "scripts", "live.sh"), "#!/bin/sh\nexec bun --port=4173 --hot ./index.html\n");
  setConfig(dir, (c) => { c.run.app.notes = "The window's Logs box sets data up."; c.run.app.clock = { pass: "true" }; });
  const p = loadProject(dir);
  expect(changedKeys(before, checkKeys(p)!)).toEqual([]);
  // The smoke check is owed until it passes for the harness as it is now.
  const lock = readLock(p);
  lock.harness = { app: harnessKeys(p)!.get("app")! };
  writeLock(p, lock);
  expect(owedHarness(loadProject(dir))).toEqual([]);
  writeFileSync(join(dir, "scripts", "live.sh"), "#!/bin/sh\nexec bun ./index.html\n");
  expect(owedHarness(loadProject(dir))).toEqual([{ app: "app", why: "changed since its smoke check passed" }]);
  // The rest of the config still reaches every node.
  setConfig(dir, (c) => { c.maxNodeLines = 90; });
  expect(changedKeys(before, checkKeys(loadProject(dir))!).length).toBe(before.size);
});

test("a harness with no smoke check is checked by the agents that perform in it: a change to it reaches their nodes only", () => {
  const dir = kata(null);
  const p0 = loadProject(dir);
  const before = checkKeys(p0)!;
  writeFileSync(join(dir, "scripts", "live.sh"), "#!/bin/sh\nexec bun --port=4173 --hot ./index.html\n");
  const p = loadProject(dir);
  const changed = changedKeys(before, checkKeys(p)!);
  expect(changed).toEqual(p.ordered.filter(agentVerified).map((n) => n.name).sort());
  expect(changed.length).toBeLessThan(p.ordered.length);
  expect(lint(p).some((d) => d.code === "harness-without-smoke")).toBe(true);
});

test("for a change, the harness is not everything: with a smoke check it reaches no node, and the build says it runs", () => {
  const dir = kata();
  writeFileSync(join(dir, "scripts", "live.sh"), "#!/bin/sh\nexec bun ./index.html\n");
  setConfig(dir, (c) => { c.run.app.notes = "Use the Logs box."; });
  const a = affectedNodes(loadProject(dir), "HEAD");
  expect(a.everything).toBeUndefined();
  expect(a.nodes).toEqual([]);
  expect(a.harness).toEqual(["app"]);
  expect(formatAffected(a)).toContain("run.app changed since HEAD");
  // Outside `run`, the config reaches everything.
  setConfig(dir, (c) => { c.maxNodeLines = 90; });
  expect(affectedNodes(loadProject(dir), "HEAD").everything).toEqual(["ail.config.json"]);
});

test("checks an ail before the harness recorded still stand", () => {
  const dir = kata();
  const p = loadProject(dir);
  const old = checkKeys(p, specHash, true)!;
  expect(changedKeys(old, checkKeys(p)!).length).toBeGreaterThan(0);
  const lock = readLock(p);
  lock.checked = Object.fromEntries([...old].map(([node, key]) => [node, { key }]));
  writeLock(p, lock);
  expect(owedChecks(loadProject(dir))).toEqual([]);
  expect(upgradeChecked(loadProject(dir), checkKeys(loadProject(dir))!).length).toBe(old.size);
  expect(readLock(loadProject(dir)).checked!["App"]!.key).toBe(checkKeys(loadProject(dir))!.get("App")!);
});

let server: ReturnType<typeof Bun.serve>;
let browser: import("playwright").Browser;
beforeAll(async () => {
  server = Bun.serve({ port: 0, fetch: () => new Response("<!doctype html><p>Last feed 3 hours ago</p>", { headers: { "content-type": "text/html" } }) });
  browser = await (await import("playwright")).chromium.launch();
});
afterAll(async () => { await browser?.close(); server?.stop(true); });

test("the smoke check runs against the app, with its URL, and is recorded once it passes; one that fails says why", async () => {
  const dir = tempProject("areas");
  git(dir, "init", "-q");
  const url = `http://localhost:${server.port}/`;
  setConfig(dir, (c) => { c.run = { app: { url, smoke: `test "$AIL_APP_URL" = "${url}"` } }; });
  commit(dir);
  expect(owedHarness(load(dir)).map((h) => h.app)).toEqual(["app"]);
  expect([...await smokeOnly(load(dir), ["app"])]).toEqual([]);
  expect(owedHarness(load(dir))).toEqual([]);
  setConfig(dir, (c) => { c.run.app.smoke = "echo the window never opened; exit 2"; });
  const failed = await smokeOnly(load(dir), ["app"]);
  expect(failed.get("app")).toContain("the window never opened");
  expect(owedHarness(load(dir)).map((h) => h.app)).toEqual(["app"]);
});

test("a scenario's clock steps are read in AIL's notation and in words", () => {
  expect(parseDuration("5 min")).toBe(300_000);
  expect(parseDuration("1 h 30 min")).toBe(5_400_000);
  expect(parseDuration("2 hours and 5 minutes")).toBe(7_500_000);
  expect(parseDuration("an hour")).toBe(3_600_000);
  expect(parseDuration("half an hour")).toBe(1_800_000);
  expect(parseDuration("the bill")).toBeNull();
  expect(parseTime("02:46")).toEqual({ clock: "02:46" });
  expect(parseTime("2:46 PM")).toEqual({ clock: "14:46" });
  expect(parseTime("12:05 am")).toEqual({ clock: "00:05" });
  expect(parseTime("2026-11-20 08:00")).toEqual({ date: "2026-11-20", clock: "08:00" });
  expect(clockStep("Given the time is 02:46")).toEqual({ set: { clock: "02:46" }, text: "Given the time is 02:46" });
  expect(clockStep("When 1 h passes")).toEqual({ pass: 3_600_000, text: "When 1 h passes" });
  expect(clockStep("And another 5 minutes pass")).toEqual({ pass: 300_000, text: "And another 5 minutes pass" });
  expect(clockStep("When the parent taps Done")).toBeNull();
  expect(clockStep("Then the bill passes")).toBeNull();
  expect(say({ do: "pass", duration: "1 h 30 min" })).toBe("let 1 h 30 min pass");
});

const FEED = "```ail\nnode LastFeed : view   level: 2-experience\n  why   People see how long since the baby ate.   <- AreaA\n  what\n    Scenario: an hour later\n      Given the time is 02:46\n      And a feed 3 hours ago\n      When 1 h passes\n      Then it reads \"Last feed 4 hours ago\"\n  how\n    decide the time is rounded down to whole hours after 2 hours\n      because minutes stop mattering\n  look\n    layout    a line of text\n```\n";

function feedProject(run: Record<string, unknown>) {
  const dir = tempProject("areas");
  const area = join(dir, "a", "a.ail.md");
  writeFileSync(area, readFileSync(area, "utf8").replace("  uses  Price", "  uses  Price\n  children  LastFeed"));
  writeFileSync(specFile(dir, "a/last-feed/last-feed.ail.md"), FEED);
  setConfig(dir, (c) => { c.run = run; });
  const p = load(dir);
  return { dir, p, n: p.nodes.get("LastFeed")! };
}

test("lint: time a scenario moves needs the app's clock, and a rule with numbers that only an agent checks wants an fn node", () => {
  const without = lint(feedProject({ app: { url: "http://localhost:1/" } }).p).filter((d) => d.node === "LastFeed");
  expect(without.filter((d) => d.code === "no-clock").map((d) => d.message)).toEqual([
    expect.stringContaining("sets the time, but no run spec"),
    expect.stringContaining("an agent waits at most 15 s at a time"),
  ]);
  expect(without.find((d) => d.code === "rule-in-agent-check")!.message).toContain("as an `fn` node with examples");
  const withClock = lint(feedProject({ app: { url: "http://localhost:1/", clock: { set: "true", pass: "true" } } }).p);
  expect(withClock.filter((d) => d.code === "no-clock")).toEqual([]);
});

function spy(replies: string[]): Provider & { seen: CompletionRequest[] } {
  const seen: CompletionRequest[] = [];
  return { id: "spy", seen, complete: async (req) => { seen.push(req); return replies.shift() ?? '{"do": "done", "pass": false}'; } };
}

test("ail sets the time a Given states before the agent starts, lets time pass when the agent asks, and the agent reads the app's notes", async () => {
  const { dir, p, n } = feedProject({});
  const log = join(dir, "clock.log");
  const spec = { url: `http://localhost:${server.port}/`, notes: "The Logs box adds a feed: type \"feed 3h\".", clock: { set: `echo "set {time}" >> ${log}`, pass: `echo "pass {minutes}" >> ${log}` } };
  const provider = spy(['{"do": "pass", "duration": "1 h"}', '{"do": "done", "pass": true, "why": "It reads Last feed 4 hours ago."}']);
  const run = await performScenario(p, n, tasksOf(n)[0]!, { provider, browser, url: spec.url, run: { name: "app", spec, env: {} } });
  expect(run.ok).toBe(true);
  const lines = readFileSync(log, "utf8").trim().split("\n");
  expect(lines[0]).toMatch(/^set \d{4}-\d{2}-\d{2} 02:46$/);
  expect(lines[1]).toBe("pass 60");
  expect(provider.seen[0]!.prompt).toContain("## How this app is worked");
  expect(provider.seen[0]!.prompt).toContain("type \"feed 3h\"");
  expect(provider.seen[0]!.prompt).toMatch(/ail set the app's clock to \d{4}-\d{2}-\d{2} 02:46, for "Given the time is 02:46"/);
  expect(provider.seen[0]!.system).toContain('{"do": "pass", "duration": "1 h"}');
  expect(provider.seen[1]!.prompt).toContain("let 1 h pass → done");
  // A replay can't move the clock: the scenario is left to an agent.
  expect(run.trace).toBeUndefined();
}, 60000);

test("without a clock, the agent is told time runs in real time, and a pass fails", async () => {
  const { p, n } = feedProject({});
  const text = performTask(p, n, tasksOf(n)[0]!, "http://x/", "http://x/", [], "");
  expect(text).toContain("This app's clock is not ail's to move");
  const provider = spy(['{"do": "pass", "duration": "1 h"}', '{"do": "done", "pass": false, "why": "no clock"}']);
  await performScenario(p, n, tasksOf(n)[0]!, { provider, browser, url: `http://localhost:${server.port}/`, run: { name: "app", spec: { url: "x" }, env: {} } });
  expect(provider.seen[1]!.prompt).toContain("failed: this app's clock is not ail's to move (no run.app.clock.pass)");
}, 60000);
