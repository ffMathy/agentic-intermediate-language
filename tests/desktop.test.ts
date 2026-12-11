// An app need not be a web app: one with no URL is a desktop app, which an agent performs on its X display, pointing
// at what it acts on. And the config need not say how to start the app: a model works it out from the project.
import { expect, test } from "bun:test";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { desktopMissing, xdoCommands, xdoKey } from "../src/desktop.ts";
import { appUrl, displayOf, launchApp, parseAnswer, projectFacts, runnable } from "../src/launch.ts";
import { describe as say, performScenario, performTask, tasksOf } from "../src/perform.ts";
import type { CompletionRequest, Provider } from "../src/providers/index.ts";
import { getProvider } from "../src/providers/index.ts";
import { freePort, load, mockFile, specFile, tempProject } from "./helpers.ts";

const NOTE = "```ail\nnode Note : view   level: 2-experience\n  why   People read what was left for them.   <- AreaA\n  what\n    Scenario: reading\n      Given a note that says hello\n      Then it says \"hello\"\n  look\n    layout    a small window with the note\n```\n";

function project(run?: Record<string, unknown>) {
  const dir = tempProject("areas");
  const area = join(dir, "a", "a.ail.md");
  writeFileSync(area, readFileSync(area, "utf8").replace("  uses  Price", "  uses  Price\n  children  Note"));
  writeFileSync(specFile(dir, "a/note/note.ail.md"), NOTE);
  if (run) {
    const cfg = join(dir, "ail.config.json");
    writeFileSync(cfg, JSON.stringify({ ...(existsSync(cfg) ? JSON.parse(readFileSync(cfg, "utf8")) : {}), run }, null, 2));
  }
  const p = load(dir);
  return { dir, p, n: p.nodes.get("Note")! };
}

/** A provider that answers from a list, and keeps every request. */
function spy(answers: string[]): Provider & { seen: CompletionRequest[] } {
  const seen: CompletionRequest[] = [];
  return { id: "spy", seen, async complete(req) { seen.push(req); return answers[Math.min(seen.length - 1, answers.length - 1)]!; } };
}

test("keys and chords as a browser names them are xdotool's", () => {
  expect(xdoKey("Enter")).toBe("Return");
  expect(xdoKey("Control+Alt+Space")).toBe("ctrl+alt+space");
  expect(xdoKey("ctrl+F")).toBe("ctrl+f");
  expect(xdoKey("ArrowDown")).toBe("Down");
  expect(xdoKey("PageDown")).toBe("Next");
  expect(xdoKey("Backspace")).toBe("BackSpace");
  expect(xdoKey("Meta+f5")).toBe("super+F5");
});

test("an action on the desktop is carried out at the point the agent names", () => {
  expect(xdoCommands({ do: "click", x: 10.4, y: 20 })).toEqual([["mousemove", "--sync", "10", "20", "click", "--repeat", "1", "1"]]);
  expect(xdoCommands({ do: "click", x: 5, y: 5, button: "right", double: true })[0]!.slice(-3)).toEqual(["--repeat", "2", "3"]);
  // Off the screen is the screen's edge.
  expect(xdoCommands({ do: "hover", x: 5000, y: -3 })).toEqual([["mousemove", "--sync", "1023", "0"]]);
  expect(xdoCommands({ do: "type", x: 1, y: 2, value: "hi" })).toEqual([["mousemove", "--sync", "1", "2", "click", "1"], ["key", "ctrl+a"], ["type", "--delay", "25", "--", "hi"]]);
  expect(xdoCommands({ do: "type", value: "hi" })).toEqual([["type", "--delay", "25", "--", "hi"]]);
  expect(xdoCommands({ do: "press", key: "Escape" })).toEqual([["key", "Escape"]]);
  expect(xdoCommands({ do: "scroll", x: 3, y: 4, dy: -2 })).toEqual([["mousemove", "--sync", "3", "4", "click", "--repeat", "2", "4"]]);
  expect(xdoCommands({ do: "drag", x: 1, y: 1, toX: 9, toY: 9 })[0]).toEqual(["mousemove", "--sync", "1", "1", "mousedown", "1", "mousemove", "--sync", "9", "9", "mouseup", "1"]);
  expect(() => xdoCommands({ do: "click", role: "button", name: "Pay" })).toThrow("needs x and y");
  expect(() => xdoCommands({ do: "goto", path: "/" })).toThrow("not an action on the desktop");
  expect(say({ do: "click", x: 40, y: 50 })).toBe("click at 40,50");
  expect(say({ do: "type", x: 1, y: 2, value: "Ada" })).toBe("type “Ada” at 1,2");
  expect(say({ do: "drag", x: 1, y: 2, toX: 3, toY: 4 })).toBe("drag from 1,2 to 3,4");
});

test("a run spec with a URL is a web app; one with none is a desktop app on its display", () => {
  expect(appUrl({ start: "x", ready: "http://localhost:1/" })).toBe("http://localhost:1/");
  expect(appUrl({ start: "x" })).toBeNull();
  expect(displayOf({ start: "x", env: { DISPLAY: ":97" } })).toBe(":97");
  expect(displayOf({ start: "x", display: ":5", env: { DISPLAY: ":97" } })).toBe(":5");
  expect(runnable({ start: "x" })).toBe(true);
  expect(runnable({ url: "http://a/" })).toBe(true);
  expect(runnable({ cwd: "." })).toBe(false);
  expect(runnable(undefined)).toBe(false);
});

test("on a desktop the agent is told the display, the screen's size and the windows, not a page", () => {
  const { p, n } = project();
  const text = performTask(p, n, tasksOf(n)[0]!, "", "display :91", [], "- “Note” at 0,0, 300 × 80 (focused)", undefined, { display: ":91", width: 1024, height: 768 });
  expect(text).toContain("desktop app, on X display :91");
  expect(text).toContain("1024 × 768 pixels");
  expect(text).toContain("The windows open on it:");
  expect(text).not.toContain("accessibility tree");
});

test("a model's answer is the JSON object it ends with", () => {
  expect(parseAnswer('It has a dev script.\n{"start": "npm run dev", "url": "http://localhost:5173/"}')).toEqual({ start: "npm run dev", url: "http://localhost:5173/" });
  expect(parseAnswer('{"cannot": "it needs an iPhone"}')).toEqual({ cannot: "it needs an iPhone" });
  expect(parseAnswer("no idea")).toBeNull();
});

test("what a model reads to start the app: the files, the README and the tools here", () => {
  const { dir, p } = project({ app: { start: "bun run serve", url: "http://localhost:4000/" } });
  writeFileSync(join(dir, "README.md"), "# Shop\nRun it with `bun run serve`.\n");
  Bun.spawnSync(["git", "init", "-q"], { cwd: dir });
  Bun.spawnSync(["git", "add", "-A"], { cwd: dir });
  const facts = projectFacts(p, "legacy");
  expect(facts).toContain("README.md");
  expect(facts).toContain("Run it with `bun run serve`.");
  expect(facts).toContain('"start": "bun run serve"');
  expect(facts).toMatch(/Tools: .*bun/);
});

test("when the config doesn't say how to start the app, a model works it out, learns from a failed try, and it is saved", async () => {
  const { dir, p } = project();
  const port = freePort();
  const serve = `bun -e 'Bun.serve({ port: ${port}, fetch: () => new Response("ok") }); setInterval(() => {}, 1000)'`;
  const provider = spy([
    '{"start": "exit 3", "url": "http://127.0.0.1:1/", "timeout": 5}',
    `It exited: the server needs bun.\n{"start": ${JSON.stringify(serve)}, "url": "http://127.0.0.1:${port}/", "timeout": 20}`,
  ]);
  const app = await launchApp(p, "legacy", { provider });
  try {
    expect(app.found).toBe(true);
    expect(app.url).toBe(`http://127.0.0.1:${port}/`);
    expect(await (await fetch(app.url!)).text()).toBe("ok");
    expect(provider.seen).toHaveLength(2);
    expect(provider.seen[1]!.prompt).toContain("## What you tried");
    expect(provider.seen[1]!.prompt).toContain("exited (3)");
    expect(JSON.parse(readFileSync(join(dir, "ail.config.json"), "utf8")).run.legacy.start).toBe(serve);
    expect(p.config.run?.legacy?.start).toBe(serve);
  } finally { app.stop(); }
}, 60000);

test("an app a model says can't run here is an error that says why", async () => {
  const { p } = project();
  const provider = getProvider(`mock:${mockFile(tempProject("areas"), { "legacy#start-app": ['{"cannot": "it is an iOS app: it needs a simulator"}'] })}`);
  expect(launchApp(p, "legacy", { provider })).rejects.toThrow("it needs a simulator");
  expect(launchApp(p, "legacy", {})).rejects.toThrow("no run.legacy");
});

const canDesktop = !desktopMissing() && !!Bun.which("Xvfb") && !!Bun.which("xmessage");

test.skipIf(!canDesktop)("a desktop app starts on a virtual display, ready once it shows a window, and the agent performs on its screen", async () => {
  const { p, n } = project({ legacy: { start: "xmessage -geometry 320x90+20+20 -buttons Close:0 hello", timeout: 20 } });
  const app = await launchApp(p, "legacy", {});
  try {
    expect(app.url).toBeUndefined();
    expect(app.display).toMatch(/^:\d+$/);
    const provider = spy(['{"do": "click", "x": 60, "y": 60}', '{"do": "done", "pass": true, "why": "The window says hello."}']);
    const run = await performScenario(p, n, tasksOf(n)[0]!, { provider, display: app.display });
    expect(run.ok).toBe(true);
    expect(run.steps.map((s) => s.action)).toEqual(["click at 60,60"]);
    expect(run.final!.subarray(1, 4).toString()).toBe("PNG");
    expect(provider.seen[0]!.system).toContain("## On a desktop");
    expect(provider.seen[0]!.prompt).toContain(`X display ${app.display}`);
    expect(provider.seen[0]!.prompt).toContain("xmessage");
  } finally { app.stop(); }
}, 60000);
