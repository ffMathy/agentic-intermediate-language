// What a person sees is verified by an agent, never by test code: it performs each scenario in the running app,
// and its screens are committed beside the spec, a folder per scenario with a README.md that tells the scenario.
import { afterAll, beforeAll, expect, test } from "bun:test";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { verdictOf } from "../src/agent.ts";
import { actionsOf, describe as say, parseAction, performScenario, tasksOf, type Performance } from "../src/perform.ts";
import { agentVerified } from "../src/project.ts";
import { getProvider } from "../src/providers/index.ts";
import { nodeShotsDir, readShotsIndex, saveScreens, scenarioBlock, upgradeShots } from "../src/shots.ts";
import { needsDerivedCheck } from "../src/verify.ts";
import { load, mockFile, reply, specFile, tempProject } from "./helpers.ts";

const RECEIPT = "```ail\nnode Receipt : view   level: 2-experience\n  why   People see what they paid.   <- AreaA\n  what\n    Scenario: paying\n      Given a cart with one book\n      When the person pays\n      Then the receipt is shown\n    Scenario: paying twice\n      Then one receipt is shown\n  look\n    layout    a card with the total\n```\n";

function project() {
  const dir = tempProject("areas");
  const area = join(dir, "a", "a.ail.md");
  writeFileSync(area, readFileSync(area, "utf8").replace("  uses  Price", "  uses  Price\n  children  Receipt"));
  writeFileSync(specFile(dir, "a/receipt/receipt.ail.md"), RECEIPT);
  const p = load(dir);
  return { dir, p, n: p.nodes.get("Receipt")! };
}

// A page to perform on: a name field, a Pay button that shows a receipt after a moment.
const PAGE = `<!doctype html><html><body style="font:16px sans-serif">
<label>Name <input aria-label="Name"></label>
<button onclick="setTimeout(() => { document.getElementById('r').textContent = 'Receipt for ' + document.querySelector('input').value }, 300)">Pay</button>
<p id="r"></p></body></html>`;
let server: ReturnType<typeof Bun.serve>;
let browser: import("playwright").Browser;
beforeAll(async () => {
  server = Bun.serve({ port: 0, fetch: () => new Response(PAGE, { headers: { "content-type": "text/html" } }) });
  browser = await (await import("playwright")).chromium.launch();
});
afterAll(async () => { await browser?.close(); server?.stop(true); });

test("a node with a look, a flow or the root is verified by an agent, so it gets no derived check", () => {
  const { p, n } = project();
  expect(agentVerified(n)).toBe(true);
  expect(needsDerivedCheck(n, p)).toBe(false);
  const price = p.nodes.get("Price")!;
  expect(agentVerified(price)).toBe(false);
});

test("each scenario and verify item is a task, and an action is read from the last JSON object of a reply", () => {
  const { n } = project();
  expect(tasksOf(n).map((t) => t.title)).toEqual(["paying", "paying twice"]);
  expect(tasksOf(n)[0]!.text).toContain("Given a cart with one book");
  expect(parseAction('I will click it.\n{"do": "click", "role": "button", "name": "Pay"}')).toEqual({ do: "click", role: "button", name: "Pay" });
  expect(parseAction("no action")).toBeNull();
  expect(say({ do: "fill", role: "textbox", name: "Name", value: "Ada" })).toBe("type “Ada” into “Name”");
  expect(say({ do: "resize", width: 375, height: 740 })).toBe("make the window 375 × 740");
  // A wait is at most 15 s: the history says so, or the agent counts a minute that never passed.
  expect(say({ do: "wait", ms: 2000 })).toBe("wait 2 s");
  expect(say({ do: "wait", ms: 60000 })).toBe("wait 15 s, not the 60 s asked for: a wait is at most 15 s, so a longer one takes several");
});

test("the agent performs a scenario: the screen before each action is a step, what it watched too, and what it typed is test data", async () => {
  const { dir, p, n } = project();
  const provider = getProvider(`mock:${mockFile(dir, { "Receipt#perform": [
    '{"do": "fill", "role": "textbox", "name": "Name", "value": "Ada"}',
    '{"do": "click", "role": "button", "name": "Pay", "watch": 1000, "every": 500}',
    '{"do": "done", "pass": true, "why": "The receipt for Ada is shown.", "data": ["a cart with one book"]}',
  ] })}`);
  const run = await performScenario(p, n, tasksOf(n)[0]!, { provider, browser, url: `http://localhost:${server.port}/` });
  expect(run.ok).toBe(true);
  expect(run.why).toBe("The receipt for Ada is shown.");
  expect(run.steps.map((s) => s.action)).toEqual(["type “Ada” into “Name”", "click “Pay”", expect.stringMatching(/ s after click “Pay”$/), expect.stringMatching(/ s after click “Pay”$/)]);
  expect(run.steps.filter((s) => s.watched).length).toBe(2);
  expect(run.data).toEqual(["typed “Ada” into “Name”", "a cart with one book"]);
  expect(run.final?.length).toBeGreaterThan(0);
});

test("a verdict decided on a watched screen ends on it, for a Then that is gone from the screen now", async () => {
  const { dir, p, n } = project();
  const provider = getProvider(`mock:${mockFile(dir, { "Receipt#perform": [
    '{"do": "click", "role": "button", "name": "Pay", "watch": 800, "every": 200}',
    '{"do": "done", "pass": true, "why": "Decided on the first watched screen.", "screen": 1}',
  ] })}`);
  const run = await performScenario(p, n, tasksOf(n)[0]!, { provider, browser, url: `http://localhost:${server.port}/` });
  const watched = run.steps.filter((s) => s.watched);
  // The receipt shows 300 ms after the click: the first watched screen, at 200 ms, is not the screen now.
  expect(watched.length).toBe(4);
  expect(run.final?.equals(watched[0]!.png)).toBe(true);
  expect(run.final?.equals(watched.at(-1)!.png)).toBe(false);
});

test("a scenario not decided within its actions fails, after the run spec's actions when it gives them (30 otherwise, at most 100)", async () => {
  const { dir, p, n } = project();
  const provider = getProvider(`mock:${mockFile(dir, { "Receipt#perform": ['{"do": "wait", "ms": 1}'] })}`);
  const run = await performScenario(p, n, tasksOf(n)[0]!, { provider, browser, url: `http://localhost:${server.port}/`, actions: 3 });
  expect(run.ok).toBe(false);
  expect(run.why).toBe("not decided after 3 actions");
  expect(actionsOf(undefined)).toBe(30);
  expect(actionsOf(60)).toBe(60);
  expect(actionsOf(500)).toBe(100);
  expect(actionsOf(0)).toBe(30);
});

test("a scenario the agent can't set up through the app is a STOP for the spec, and a failed one says why", async () => {
  const { dir, p, n } = project();
  const provider = getProvider(`mock:${mockFile(dir, { "Receipt#perform": ['{"do": "stop", "question": "Which screen shows a cart?"}'] })}`);
  const run = await performScenario(p, n, tasksOf(n)[0]!, { provider, browser, url: `http://localhost:${server.port}/` });
  expect(run.stop).toBe("Which screen shows a cart?");
  const perf: Performance = { node: "Receipt", runs: [run], stop: run.stop };
  expect(verdictOf(perf).ok).toBe(false);
  expect(verdictOf(perf).detail).toContain("STOP: Which screen shows a cart?");
  const failed: Performance = { node: "Receipt", runs: [{ title: "paying", ok: false, why: "no receipt", final: null, steps: [] }] };
  expect(verdictOf(failed).detail).toContain("✗ paying: no receipt");
});

const png = (s: string) => Buffer.from(s);
const perf = (): Performance => ({ node: "Receipt", runs: [
  { title: "paying", text: "Scenario: paying\nThen the receipt is shown", ok: true, why: "It is shown.", final: png("final"), data: ["typed “Ada” into “Name”"],
    steps: [{ action: "click “Pay”", png: png("s1") }, { action: "0.5 s after click “Pay”", png: png("s2"), watched: true }] },
  { title: "paying twice", ok: false, why: "Two receipts.", final: png("final2"), steps: [] },
] });

test("each scenario gets a folder of its own beside the spec: its steps, its final screen and a README.md that tells it", () => {
  const { p, n } = project();
  const shots = saveScreens(p, n, perf());
  const dir = nodeShotsDir(p, n);
  expect(readdirSync(dir).sort()).toEqual(["01-paying", "02-paying-twice", "shots.json"]);
  expect(readdirSync(join(dir, "01-paying")).sort()).toEqual(["README.md", "final.png", "step-01.png", "step-02.png"]);
  const doc = readFileSync(join(dir, "01-paying", "README.md"), "utf8");
  expect(doc).toStartWith("# Receipt · paying\n");
  expect(doc).toContain("✅ **Holds.** It is shown.");
  expect(doc).toContain("Then the receipt is shown");
  expect(doc).toContain("**Test data**\n\n- typed “Ada” into “Name”");
  expect(doc).toContain('1. at the start<br>\n   <img src="step-01.png"');
  expect(doc).toContain("2. 👁 watched, 0.5 s after click “Pay”");
  expect(doc).toContain("**The screen it ended on**, after: click “Pay”");
  expect(doc).toMatch(/<img src="final.png" width="\d+"/);
  expect(readFileSync(join(dir, "02-paying-twice", "README.md"), "utf8")).toContain("❌ **Does not hold.** Two receipts.");

  const idx = readShotsIndex(dir)!;
  expect(idx.shots[0]).toMatchObject({ test: "paying", ok: true, data: ["typed “Ada” into “Name”"], dir: join(dir, "01-paying"), file: join(dir, "01-paying", "final.png"), doc: join(dir, "01-paying", "README.md") });
  expect(idx.shots[0]!.steps?.[1]).toMatchObject({ watched: true });
  expect(shots.length).toBe(2);

  // Verified again: the old folders go, whatever they held.
  saveScreens(p, n, { node: "Receipt", runs: [perf().runs[1]!] });
  expect(readdirSync(dir).sort()).toEqual(["01-paying-twice", "shots.json"]);
});

test("a pull request shows each scenario's README.md in a block of its own, its images linked where they are pushed", () => {
  const { p, n } = project();
  saveScreens(p, n, perf());
  const shot = readShotsIndex(nodeShotsDir(p, n))!.shots[0]!;
  const block = scenarioBlock(shot, (f) => `https://example.com/${f.split("/").slice(-2).join("/")}`);
  expect(block).toStartWith("<details><summary>✅ paying · 2 step(s)</summary>");
  expect(block).not.toContain("# Receipt · paying");
  expect(block).toContain("**Test data**");
  expect(block).toContain('src="https://example.com/01-paying/step-01.png"');
  expect(block).toContain('src="https://example.com/01-paying/final.png"');
  expect(block.trimEnd()).toEndWith("</details>");
  // An image that isn't pushed is left out, not linked to nowhere.
  expect(scenarioBlock(shot, () => null)).not.toContain("<img");
});

test("screenshots kept flat by an older build move into a folder per scenario, with a README.md", () => {
  const { p, n } = project();
  const dir = nodeShotsDir(p, n);
  mkdirSync(dir, { recursive: true });
  for (const f of ["01-paying.png", "01-paying-step-01.png"]) writeFileSync(join(dir, f), "png");
  writeFileSync(join(dir, "shots.json"), JSON.stringify({ node: "Receipt", shots: [{ test: "paying", file: "01-paying.png", ok: true, why: "It is shown.", steps: [{ action: "type “Ada” into “Name”", file: "01-paying-step-01.png" }] }] }));
  expect(upgradeShots(p)).toBe(true);
  expect(readdirSync(dir).sort()).toEqual(["01-paying", "shots.json"]);
  expect(readdirSync(join(dir, "01-paying")).sort()).toEqual(["README.md", "final.png", "step-01.png"]);
  const doc = readFileSync(join(dir, "01-paying", "README.md"), "utf8");
  expect(doc).toContain("Given a cart with one book");
  expect(doc).toContain("- typed “Ada” into “Name”");
  expect(upgradeShots(p)).toBe(false);
  expect(existsSync(join(dir, "01-paying.png"))).toBe(false);
});

test("compiling a node an agent verifies checks what it can without the app: the agent performs it once it is built", async () => {
  const { verifyNode } = await import("../src/verify.ts");
  const { p, n } = project();
  expect(verifyNode(p, n, { agentLater: true }).checks.some((c) => c.kind === "tests")).toBe(false);
});

test("a scenario this machine can't perform at all is left for elsewhere: no screens, and the node's other scenarios still run", async () => {
  const { dir, p, n } = project();
  const provider = getProvider(`mock:${mockFile(dir, { "Receipt#perform": [
    '{"do": "elsewhere", "needs": "Windows, in a Remote Desktop session", "why": "This machine is Linux."}',
    '{"do": "done", "pass": true, "why": "One receipt."}',
  ] })}`);
  const { performNode } = await import("../src/perform.ts");
  const logged: string[] = [];
  const perf = await performNode(p, n, { provider, browser, url: `http://localhost:${server.port}/`, log: (s) => logged.push(s) });
  expect(perf.stop).toBeUndefined();
  expect(perf.runs.map((r) => [r.title, r.elsewhere ?? null, r.final ? "screen" : null])).toEqual([
    ["paying", "Windows, in a Remote Desktop session", null], ["paying twice", null, "screen"],
  ]);
  expect(logged[0]).toBe("Receipt · paying: not performed here: needs Windows, in a Remote Desktop session (This machine is Linux.)");

  // The verdict stands on what was performed, and names what was left.
  const v = verdictOf(perf);
  expect(v.ok).toBe(true);
  expect(v.tests).toEqual([{ name: "paying twice", ok: true }]);
  expect(v.elsewhere).toEqual([{ test: "paying", needs: "Windows, in a Remote Desktop session" }]);
  expect(v.detail).toContain("1 not performed here: paying (needs Windows, in a Remote Desktop session)");
  // A scenario that was performed and failed still fails the node.
  const failed = verdictOf({ ...perf, runs: [perf.runs[0]!, { ...perf.runs[1]!, ok: false, why: "two" }] });
  expect(failed.ok).toBe(false);
  expect(failed.detail).toBe("✗ paying twice: two");
});

test("the screens another machine committed for a scenario this one left for elsewhere stay, in the node's order", () => {
  const { p, n } = project();
  saveScreens(p, n, perf());
  const dir = nodeShotsDir(p, n);
  // Linux can perform "paying twice" but not "paying": the screens Windows committed for "paying" stay.
  saveScreens(p, n, { node: "Receipt", runs: [
    { title: "paying", ok: false, why: "needs Windows", final: null, steps: [], elsewhere: "Windows" },
    { title: "paying twice", ok: true, why: "One receipt.", final: png("again"), steps: [] },
  ] });
  expect(readdirSync(dir).sort()).toEqual(["01-paying", "02-paying-twice", "shots.json"]);
  expect(readdirSync(join(dir, "01-paying")).sort()).toEqual(["README.md", "final.png", "step-01.png", "step-02.png"]);
  const idx = readShotsIndex(dir)!;
  expect(idx.shots.map((s) => [s.test, s.ok])).toEqual([["paying", true], ["paying twice", true]]);
  expect(readFileSync(join(dir, "02-paying-twice", "final.png"), "utf8")).toBe("again");
  // A scenario only left for elsewhere keeps its screens, and the ones no longer in the run go.
  saveScreens(p, n, { node: "Receipt", runs: [{ title: "paying twice", ok: false, why: "x", final: null, steps: [], elsewhere: "macOS" }] });
  expect(readdirSync(dir).sort()).toEqual(["02-paying-twice", "shots.json"]);
  // Nothing committed for it: nothing is kept, and no folder is made.
  saveScreens(p, n, { node: "Receipt", runs: [{ title: "paying", ok: false, why: "x", final: null, steps: [], elsewhere: "macOS" }] });
  expect(existsSync(join(dir, "shots.json"))).toBe(false);
});

test("an agent is told which machine it is on, so it knows what it can perform", async () => {
  const { performTask } = await import("../src/perform.ts");
  const { platformName } = await import("../src/checked.ts");
  const { p, n } = project();
  const text = performTask(p, n, tasksOf(n)[0]!, "http://x.test/", "http://x.test/", [], "");
  expect(text).toContain(`## This machine\n${platformName()} (${process.arch}).`);
  expect(platformName("win32")).toBe("Windows");
  expect(platformName("darwin")).toBe("macOS");
  expect(platformName("aix")).toBe("aix");
});

test("a scenario the spec tags with another platform is left for it without asking a model; its tag isn't part of its name", async () => {
  const { dir, n: _n } = project();
  const other = process.platform === "win32" ? "linux" : "windows";
  const spec = join(dir, "a/receipt/receipt.ail.md");
  writeFileSync(spec, readFileSync(spec, "utf8").replace("Scenario: paying\n", `Scenario: paying  @${other}\n`));
  const p = load(dir);
  const n = p.nodes.get("Receipt")!;
  expect(n.scenarios[0]).toMatchObject({ title: "paying", on: [other === "linux" ? "linux" : "win32"] });
  // Only the second scenario asks the model.
  const provider = getProvider(`mock:${mockFile(dir, { "Receipt#perform": ['{"do": "done", "pass": true, "why": "One receipt."}'] })}`);
  const { performNode } = await import("../src/perform.ts");
  const perf = await performNode(p, n, { provider, browser, url: `http://localhost:${server.port}/` });
  expect(perf.runs[0]).toMatchObject({ title: "paying", elsewhere: other === "linux" ? "Linux" : "Windows", steps: [] });
  expect(perf.runs[1]).toMatchObject({ title: "paying twice", ok: true });
});

test("a passing scenario's steps become a replay in the target's language; the next build replays it, and a model judges only its screens", async () => {
  const { symlinkSync } = await import("node:fs");
  const { performNode } = await import("../src/perform.ts");
  const { refreshReplay, replayNode, replayOf } = await import("../src/replay.ts");
  const { dir, p, n } = project();
  symlinkSync(join(import.meta.dir, "..", "node_modules"), join(dir, "node_modules"));
  const url = `http://localhost:${server.port}/`;
  const provider = getProvider(`mock:${mockFile(dir, {
    "Receipt#perform": [
      '{"do": "fill", "role": "textbox", "name": "Name", "value": "Ada"}',
      '{"do": "click", "role": "button", "name": "Pay", "watch": 600, "every": 300}',
      '{"do": "done", "pass": true, "why": "The receipt for Ada is shown."}',
      '{"do": "done", "pass": true, "why": "One receipt."}',
    ],
    "Receipt#judge-replay": ['{"pass": true, "why": "The receipt for Ada is on the screen."}'],
  })}`);
  const perf = await performNode(p, n, { provider, browser, url });
  expect(perf.runs[0]!.trace).toEqual([
    { do: "fill", role: "textbox", name: "Name", value: "Ada" },
    { do: "click", role: "button", name: "Pay", watch: 600, every: 300 },
  ]);
  saveScreens(p, n, perf);
  expect(JSON.parse(readFileSync(join(nodeShotsDir(p, n), "01-paying", "actions.json"), "utf8"))).toEqual(perf.runs[0]!.trace);

  // A TypeScript target's replay is ail's own rendering: no model writes it, and it is run once to see it replays.
  const said = await refreshReplay(p, n, perf.runs, url, null);
  expect(said).toBe(`wrote ${replayOf(p, n)!.path}, which replays 1 scenario(s)`);
  const file = readFileSync(join(dir, replayOf(p, n)!.path), "utf8");
  expect(file).toMatch(/^\/\/ ail-replay-of: Receipt@[0-9a-f]{16}\n/);
  expect(file).toContain('test.skipIf(!URL_)("paying", () => replay(1, [{"do":"fill","role":"textbox","name":"Name","value":"Ada"}');
  // Steps it already replays write nothing again.
  expect(await refreshReplay(p, n, perf.runs, url, null)).toBeNull();

  const logs: string[] = [];
  const replayed = await replayNode(p, n, url, provider, (s) => logs.push(s));
  const r = replayed.get("paying")!;
  expect(r).toMatchObject({ ok: true, replayed: true, why: "The receipt for Ada is on the screen." });
  expect(r.steps.map((s) => s.action)).toEqual(["type “Ada” into “Name”", "click “Pay”", "0.3 s after click “Pay”", "0.6 s after click “Pay”"]);
  expect(logs).toContain("Receipt · paying: holds (replayed, 2 step(s))");
  // "paying twice" has no steps yet: an agent performs it.
  expect(replayed.has("paying twice")).toBe(false);

  // The app changed under the replay: it breaks, and the agent performs the scenario again.
  const moved = Bun.serve({ port: 0, fetch: () => new Response("<!doctype html><p>Closed</p>", { headers: { "content-type": "text/html" } }) });
  try {
    const broke: string[] = [];
    expect((await replayNode(p, n, `http://localhost:${moved.port}/`, provider, (s) => broke.push(s))).size).toBe(0);
    expect(broke[0]).toContain("Receipt · paying: the replay broke (step 1: nothing on the page matches");
  } finally { moved.stop(true); }
}, 120_000);

test("for a target in another language, a model translates the replay into it, where `replay.path` says, pinned to its steps", async () => {
  const { writeReplay, replayCurrent, replayOf, replayable } = await import("../src/replay.ts");
  const { dir } = project();
  const root = join(dir, "root.ail.md");
  writeFileSync(root, readFileSync(root, "utf8").replace(/target\n/, "target\n  replay.path  tests/Replays/{name}ReplayTests.cs\n  replay.run   dotnet test tests/Replays --filter {name}ReplayTests\n"));
  const p = load(dir);
  const n = p.nodes.get("Receipt")!;
  expect(replayOf(p, n)).toEqual({ path: "tests/Replays/ReceiptReplayTests.cs", run: "dotnet test tests/Replays --filter ReceiptReplayTests" });
  const scenarios = replayable(n, new Map([["paying", [{ do: "click" as const, role: "button", name: "Pay" }]]]));
  const asked: string[] = [];
  const provider = { id: "spy", complete: async (r: { prompt: string; meta?: { purpose?: string } }) => { asked.push(r.prompt); return reply("tests/Replays/ReceiptReplayTests.cs", "// ail-replay-of: Receipt@0000\npublic class ReceiptReplayTests { }"); } };
  const w = await writeReplay(p, n, scenarios, provider as never);
  expect(w).toEqual({ file: "tests/Replays/ReceiptReplayTests.cs" });
  expect(asked[0]).toContain("It is run with `dotnet test tests/Replays --filter ReceiptReplayTests`");
  expect(asked[0]).toContain('test.skipIf(!URL_)("paying", () => replay(1, [{"do":"click","role":"button","name":"Pay"}])');
  // The header is ail's, whatever the model wrote: the file is current for these steps, and not for others.
  expect(replayCurrent(p, n, scenarios)).toBe(true);
  expect(replayCurrent(p, n, replayable(n, new Map([["paying", [{ do: "click" as const, role: "button", name: "Pay twice" }]]])))).toBe(false);
});
