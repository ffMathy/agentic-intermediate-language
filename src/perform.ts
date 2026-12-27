// An agent performs a node's scenarios in the running app. AIL writes no test
// for a node with a look, a flow or the root (project.ts, agentVerified):
// whenever one needs verifying again, an agent opens the app in a browser,
// sets up what each scenario's Given describes through the app itself, does
// what its When says, and decides whether its Then holds. It sees the screen
// and the page's accessibility tree, and answers with one action at a time,
// which ail carries out with Playwright. A desktop app, one with no URL, is
// worked the same way on its X display: the agent sees the whole screen and
// the windows open, and points at what it acts on (desktop.ts). The screen before each action is a
// step, and the screen the agent decides on is the final one: both are saved,
// so the proof shows how the agent got the app there, not only where it ended.
// Time is ail's to move, where the app has a clock (clock.ts): it sets the time
// a Given states before the agent starts, and lets the time a When states pass
// when the agent asks, so no agent waits in real time.
import { partPages } from "./parts.ts";
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { afterCaptions, lastAction, shownWidth } from "./captions.ts";
import { basename, join } from "node:path";
import { specText, type AilNode } from "./parse.ts";
import { ancestors, type Project, type RunSpec } from "./project.ts";
import { clockStep, fillClock, formatDuration, parseDuration, passVars, runClock, setVars } from "./clock.ts";
import type { Provider } from "./providers/index.ts";
import { loadPrompt } from "./verify.ts";
import { desktopSurface } from "./desktop.ts";
import { platformName } from "./checked.ts";

/** What a node's agent must prove: each scenario, and each verify item. */
export interface Task { title: string; text: string; /** The platforms (`process.platform`) it is performed on; any when unset. */ on?: string[] }

/** One action of the agent, as it answers. */
export interface Action {
  do: "click" | "fill" | "type" | "press" | "select" | "hover" | "scroll" | "drag" | "goto" | "wait" | "pass" | "resize" | "done" | "stop" | "elsewhere";
  /** With pass: how long to let pass on the app's clock, as "1 h" or "5 min" (or `ms`). */
  duration?: string;
  role?: string; name?: string; text?: string; nth?: number;
  /** On a desktop: the point acted on, in pixels of the screenshot from its top left; a drag's end; the mouse button; a double click; how far to scroll (+ down). */
  x?: number; y?: number; toX?: number; toY?: number; button?: "left" | "right" | "middle"; double?: boolean; dy?: number;
  value?: string; key?: string; path?: string; ms?: number; width?: number; height?: number;
  pass?: boolean; why?: string; question?: string; note?: string;
  /** With elsewhere: the platform, system feature, hardware or service the scenario needs that this machine lacks. */
  needs?: string;
  /** With done: the test data the agent made in the app to set the scenario up (records, accounts, moves), one line each. */
  data?: string[];
  /** With done: the watched screen the verdict was decided on (1 is the first shown), for what was gone by the screen now. */
  screen?: number;
  /**
   * With any action: keep watching for this many ms after it, a screen every `every` ms (500 by default), for what
   * changes faster than the agent can look again (a timer, an animation, a demo). It sees those screens next turn.
   */
  watch?: number; every?: number;
}

/**
 * A screen on the way to a scenario's final one: what the app showed just before the agent took `action`, or (`watched`)
 * what it showed while the agent watched, `action` then saying when.
 */
export interface PerformedStep { action: string; png: Buffer; watched?: boolean }

/**
 * How one scenario went: whether its Then holds, why, the screens, and the test data the agent used: what it typed or
 * chose, and what it says it made in the app to set the scenario up.
 */
export interface ScenarioRun {
  title: string; text?: string; ok: boolean; why: string; final: Buffer | null; steps: PerformedStep[]; data?: string[];
  /**
   * Set when the scenario can't be performed on this machine at all: what it needs (a platform, a system feature,
   * hardware, a service) that this machine lacks. It neither holds nor fails here; a build where it can be performed
   * performs it (checked.ts).
   */
  elsewhere?: string;
  /**
   * The actions that worked, in order, as the agent gave them: what a replay does again (replay.ts). Kept for a run on a
   * page only, since a desktop's actions point at pixels.
   */
  trace?: Action[];
  /** Set when a replay of the trace performed it, not an agent: a model judged only the screens it ended on. */
  replayed?: boolean;
}

export interface Performance { node: string; runs: ScenarioRun[]; stop?: string }

/** At most this many actions per scenario; then it has failed. */
export const MAX_ACTIONS = 30;
/** The most a run spec's `actions` may raise it to. */
export const MAX_ACTIONS_LIMIT = 100;
/** The actions an agent has in one scenario: the run spec's `actions`, else MAX_ACTIONS. */
export const actionsOf = (actions?: number) =>
  Number.isInteger(actions) && actions! > 0 ? Math.min(actions!, MAX_ACTIONS_LIMIT) : MAX_ACTIONS;
/** At most this long, and this many screens, watched after one action. */
export const MAX_WATCH = { ms: 10000, screens: 16 };
/** The viewport the agent sees, and the screens are saved at. */
export const VIEWPORT = { width: 1024, height: 768 };

/** A node's scenarios and verify items, each as a task for the agent. */
export function tasksOf(n: AilNode): Task[] {
  const scenarios = n.scenarios.map((s) => ({ title: s.title, text: [`Scenario: ${s.title}`, ...s.steps].join("\n"), ...(s.on ? { on: s.on } : {}) }));
  const verify = n.sections.filter((s) => s.key === "verify").flatMap((s) => [s.inline, ...s.body])
    .map((l) => l.replace(/^\s*[-*]\s*/, "").trim()).filter(Boolean).map((l) => ({ title: l, text: `Check: ${l}` }));
  return [...scenarios, ...verify];
}

/** The action from an agent's reply: the last JSON object in it. */
export function parseAction(reply: string): Action | null {
  const end = reply.lastIndexOf("}");
  if (end < 0) return null;
  for (let i = reply.lastIndexOf("{", end); i >= 0; i = reply.lastIndexOf("{", i - 1)) {
    try {
      const a = JSON.parse(reply.slice(i, end + 1)) as Action;
      if (a && typeof a === "object" && typeof a.do === "string") return a;
    } catch { /* not this one: an earlier brace may start it */ }
    if (i === 0) break;
  }
  return null;
}

const quote = (s: string) => `“${s.length > 40 ? s.slice(0, 39) + "…" : s}”`;

/** An action as a person would say it: what a step's screen is captioned with. */
export function describe(a: Action): string {
  const what = a.name ?? a.text;
  const on = what ? ` ${quote(what)}` : a.x !== undefined && a.y !== undefined ? ` at ${Math.round(a.x)},${Math.round(a.y)}` : "";
  switch (a.do) {
    case "click": return `${a.button === "right" ? "right-click" : a.double ? "double-click" : "click"}${on}`;
    case "fill": case "type": return `type ${quote(a.value ?? "")}${what ? ` into${on}` : on}`;
    case "drag": return `drag from ${Math.round(a.x ?? 0)},${Math.round(a.y ?? 0)} to ${Math.round(a.toX ?? 0)},${Math.round(a.toY ?? 0)}`;
    case "press": return `press ${a.key ?? "a key"}${what ? ` on${on}` : ""}`;
    case "select": return `choose ${quote(a.value ?? "")}${what ? ` in${on}` : ""}`;
    case "hover": return `hover over${on}`;
    case "scroll": return a.dy !== undefined ? `scroll ${a.dy < 0 ? "up" : "down"}${on}` : `scroll to${on}`;
    case "goto": return `go to ${a.path ?? "/"}`;
    case "pass": { const ms = passOf(a); return ms ? `let ${formatDuration(ms)} pass` : "let time pass"; }
    case "wait": return waitOf(a.ms) < (a.ms ?? 1000)
      ? `wait ${secs(waitOf(a.ms))}, not the ${secs(a.ms!)} asked for: a wait is at most ${secs(MAX_WAIT)}, so a longer one takes several`
      : `wait ${secs(waitOf(a.ms))}`;
    case "resize": return `make the window ${a.width ?? VIEWPORT.width} × ${a.height ?? VIEWPORT.height}`;
    default: return a.do;
  }
}

const secs = (ms: number) => `${Math.round(ms / 100) / 10} s`;

/** The longest one wait action lasts. */
export const MAX_WAIT = 15000;
/** How long a pass action lets pass, in ms: its `duration`, else its `ms`. */
export const passOf = (a: Action): number | null =>
  a.duration ? parseDuration(a.duration) : typeof a.ms === "number" && a.ms > 0 ? Math.round(a.ms) : null;

/** How long a wait action of `ms` lasts. */
export const waitOf = (ms?: number) => Math.min(Math.max(ms ?? 1000, 0), MAX_WAIT);

type Page = import("playwright").Page;
type Browser = import("playwright").Browser;

/** The element an action names: by role and accessible name, else by its text. */
async function locate(page: Page, a: Action) {
  let loc;
  if (a.role) {
    const exact = page.getByRole(a.role as Parameters<Page["getByRole"]>[0], a.name ? { name: a.name, exact: true } : {});
    loc = a.name && (await exact.count()) === 0 ? page.getByRole(a.role as Parameters<Page["getByRole"]>[0], { name: a.name }) : exact;
  } else if (a.text) loc = page.getByText(a.text, { exact: false });
  else if (a.name) loc = page.getByLabel(a.name);
  else return null;
  const count = await loc.count();
  if (!count) throw new Error(`nothing on the page matches ${JSON.stringify({ role: a.role, name: a.name, text: a.text })}`);
  return loc.nth(Math.min(a.nth ?? 0, count - 1));
}

/** Carry out one action. Errors (nothing matches, a control that can't take it) are the agent's to read. */
export async function act(page: Page, a: Action, baseUrl: string): Promise<string> {
  const t = { timeout: 5000 };
  if (a.do === "type") a = { ...a, do: "fill" };
  switch (a.do) {
    case "goto": await page.goto(new URL(a.path ?? "/", baseUrl).toString(), { waitUntil: "load" }); return "done";
    case "wait": await page.waitForTimeout(waitOf(a.ms)); return "done";
    case "resize": {
      const clamp = (v: number | undefined, d: number) => Math.min(Math.max(Math.round(v ?? d), 240), 2560);
      await page.setViewportSize({ width: clamp(a.width, VIEWPORT.width), height: clamp(a.height, VIEWPORT.height) });
      return "done";
    }
    case "press": {
      const loc = await locate(page, a);
      if (loc) await loc.press(a.key ?? "Enter", t); else await page.keyboard.press(a.key ?? "Enter");
      return "done";
    }
  }
  const loc = await locate(page, a);
  if (!loc) throw new Error(`"${a.do}" needs an element: give its role and name, or its text`);
  switch (a.do) {
    case "click": await loc.click(t); break;
    case "fill": await loc.fill(a.value ?? "", t); break;
    case "select": await loc.selectOption({ label: a.value ?? "" }, t).catch(() => loc.selectOption(a.value ?? "", t)); break;
    case "hover": await loc.hover(t); break;
    case "scroll": await loc.scrollIntoViewIfNeeded(t); break;
    default: throw new Error(`unknown action "${a.do}"`);
  }
  return "done";
}

/** Let the page settle after an action: its requests, its fonts, and a moment for what it animates. */
async function settle(page: Page) {
  await page.waitForLoadState("networkidle", { timeout: 3000 }).catch(() => {});
  await page.evaluate(() => document.fonts?.ready).catch(() => {});
  await page.waitForTimeout(250);
}

/** The page's accessibility tree, as the agent reads it (cut short on a long page). */
async function tree(page: Page): Promise<string> {
  const t = await page.locator("body").ariaSnapshot({ timeout: 5000 }).catch(() => "");
  return t.length > 15000 ? t.slice(0, 15000) + "\n… (cut short: scroll to what you need)" : t;
}

/**
 * Where an agent performs a scenario: a page in a browser, or a desktop app's display. Each gives the screen, what
 * the agent reads beside it, and carries out its actions.
 */
export interface Surface {
  /** Where the agent is now: the page's address, or the display. */
  where(): string;
  shot(): Promise<Buffer>;
  settle(): Promise<void>;
  /** What the agent reads beside the screen: the page's accessibility tree, or the windows open. */
  read(): Promise<string>;
  act(a: Action): Promise<string>;
  wait(ms: number): Promise<void>;
  close(): Promise<void>;
  /** For a desktop app: its display and the screen's size, which the agent points in. */
  desktop?: { display: string; width: number; height: number };
}

/** A fresh browser context on `start`, the app at `url`. */
export async function browserSurface(browser: Browser, url: string, start: string): Promise<Surface> {
  // A person's browser lets a page they act in write to the clipboard; a headless one only does when it is granted.
  const context = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 1, permissions: ["clipboard-read", "clipboard-write"] });
  const page = await context.newPage();
  try { await page.goto(start, { waitUntil: "load", timeout: 30000 }); }
  catch (e) { await context.close(); throw e; }
  return {
    where: () => page.url(),
    shot: () => page.screenshot({ animations: "disabled" }),
    settle: () => settle(page),
    read: () => tree(page),
    act: (a) => act(page, a, url),
    wait: (ms) => page.waitForTimeout(ms),
    close: () => context.close(),
  };
}

/** The text that tells the agent what to prove, where, and what it did so far. */
export function performTask(p: Project, n: AilNode, task: Task, url: string, at: string, history: string[], aria: string, page?: string, desktop?: Surface["desktop"], run?: RunSpec): string {
  const chain = ancestors(p, n.name).map((a) => a.name);
  const users = p.ordered.filter((u) => u.uses.includes(n.name) || u.children.includes(n.name)).map((u) => u.name);
  return [
    `## Node ${n.name}`,
    ...(chain.length ? [`Its place in the spec: ${[...chain, n.name].join(" › ")}.`] : []),
    // What each says about itself (not its scenarios): where it is in the app, such as a page's address.
    ...(page ? [] : users.length ? ["Shown by these nodes: find it where the app shows them.", ...users.map((u) => {
      const what = p.nodes.get(u)!.sections.filter((x) => x.key === "what").flatMap((x) => [x.inline, ...x.body]).map((l) => l.trim())
        .filter((l) => l && !/^(Scenario|Given|When|Then|And|But)\b/.test(l) && !/^\d+\.\s/.test(l)).slice(0, 4);
      return `- ${u}${what.length ? `: ${what.join(" ")}` : ""}`;
    })] : []),
    "```ail", specText(n), "```",
    "",
    "## What to prove",
    "```", task.text, "```",
    "",
    ...(page ? [
      "## The parts site",
      `${n.name} is a part: the parts site shows it alone, set up as this scenario's Given says, at ${page}. It runs at ${url}; the page now open is ${at}. Do what the When says to the part, and judge the Then by what it shows there. The page may also show what the part reported through its events, such as "Asked for: …".`,
    ] : desktop ? [
      `## The app`,
      `It is a desktop app, on X display ${desktop.display}: the screenshot is that whole screen, ${desktop.width} × ${desktop.height} pixels. Point at what you act on by its x and y in the screenshot, from its top left. The app was started once for all of this node's scenarios, so it may still show what an earlier one left: set the Given up from there.`,
    ] : [
      `## The app`,
      `It runs at ${url}. The page now open is ${at}.`,
    ]),
    ...(run?.notes?.trim() ? ["", "## How this app is worked", "What its harness gives you beyond its screens, as the project says:", run.notes.trim()] : []),
    "",
    "## Time",
    ...(run?.clock?.pass || run?.clock?.set ? [
      ...(run.clock.set ? ["ail sets this app's clock for a step like \"Given the time is 02:46\": done before you started, as what you did so far says. Never set it through the app yourself."] : []),
      ...(run.clock.pass ? ["ail lets time pass on this app's clock at once, with every alarm and job it would run on the way. Where the scenario says time passes (\"When 1 h passes\", \"an hour later\", \"after 20 minutes\"), answer `{\"do\": \"pass\", \"duration\": \"1 h\"}` at that point. Never wait in real time for it."] : []),
    ] : [`This app's clock is not ail's to move: it runs in real time, and a wait lasts at most ${secs(MAX_WAIT)} (a few in a row wait a little longer). A scenario that needs minutes or hours to pass can't be performed here: answer \`stop\` and say so.`]),
    "",
    "## This machine",
    `${platformName()} (${process.arch}). A scenario that needs another platform, or a system feature, hardware or service this machine lacks, is answered with \`elsewhere\`.`,
    "",
    "## What you did so far",
    ...(history.length ? history.map((h, i) => `${i + 1}. ${h}`) : [page ? "Nothing yet: the scenario's page has just opened." : "Nothing yet: the app has just opened."]),
    "",
    ...(desktop ? [
      "## The screen now",
      "The screenshot attached above shows the screen. The windows open on it:",
      aria || "(none)",
    ] : [
      "## The page now",
      "The screenshot attached above shows the screen. Its accessibility tree:",
      "```", aria || "(empty)", "```",
    ]),
    "",
    "Reply with your next action, as one JSON object on the last line.",
  ].join("\n");
}

const sig = (png: Buffer) => createHash("sha256").update(png).digest("hex");

/** Where to perform: a browser and the app's URL, or a desktop app's display (its app already started there). */
export interface PerformWhere {
  browser?: Browser; url?: string; display?: string; actions?: number;
  /** The run spec the app was started with, its env, and its name in the config: its notes and clock. */
  run?: { name: string; spec: RunSpec; env: Record<string, string> };
}

/**
 * Perform one task: in a fresh browser context from the app's start page, or on the desktop app's display as the app
 * shows it now.
 */
export async function performScenario(p: Project, n: AilNode, task: Task, opts: PerformWhere & { provider: Provider; page?: string; log?: (s: string) => void }): Promise<ScenarioRun & { stop?: string }> {
  const url = opts.url ?? "";
  // A part starts on its scenario's page of the parts site; anything else on the app's start page.
  const start = opts.page ? new URL(opts.page.replace(/^\//, ""), url.endsWith("/") ? url : `${url}/`).toString() : url;
  const surface = opts.display ? desktopSurface(opts.display)
    : opts.browser && opts.url ? await browserSurface(opts.browser, url, start)
    : null;
  if (!surface) throw new Error("nowhere to perform: give a browser and the app's URL, or a desktop app's display");
  const history: string[] = [];
  const steps: PerformedStep[] = [];
  const typed: string[] = [];
  const trace: Action[] = [];
  // A scenario whose clock ail moved is never replayed: a replay can't move it.
  let clocked = false;
  const run = (r: Omit<ScenarioRun, "title" | "text">) => {
    const data = [...new Set([...typed, ...(r.data ?? [])])];
    return { ...r, title: task.title, text: task.text, ...(data.length ? { data } : {}), ...(trace.length && !surface.desktop && !clocked ? { trace } : {}) };
  };
  const spec = opts.run?.spec;
  const clockCmd = (which: "set" | "pass", vars: Record<string, string | number>) => {
    const r = runClock(p, spec!, opts.run!.env, fillClock(spec!.clock![which]!, vars));
    clocked = true;
    return r;
  };
  const system = loadPrompt("perform-scenario") + (surface.desktop ? `\n\n${loadPrompt("perform-desktop")}` : "");
  let last: string | null = null, unread = 0;
  let watched: PerformedStep[] = [];
  try {
    // The times its Given sets, set by ail before the agent starts.
    if (spec?.clock?.set) {
      for (const line of task.text.split("\n").slice(1)) {
        if (/^\s*When\b/i.test(line)) break;
        const step = clockStep(line);
        if (!step || !("set" in step)) continue;
        const vars = setVars(step.set);
        const r = clockCmd("set", vars);
        if (!r.ok) return run({ ok: false, why: `setting the app's clock to ${vars.time} failed (run.${opts.run!.name}.clock.set): ${r.output}`, final: null, steps });
        history.push(`ail set the app's clock to ${vars.time}, for "${step.text}" → done`);
        opts.log?.(`  ${n.name} · ${task.title}: the clock set to ${vars.time}`);
      }
    }
    const max = actionsOf(opts.actions);
    for (let turn = 0; turn < max; turn++) {
      await surface.settle();
      const png = await surface.shot();
      const reply = await opts.provider.complete({
        system,
        prompt: performTask(p, n, task, url, surface.where(), history, await surface.read(), opts.page && start, surface.desktop, spec),
        images: [
          ...watched.map((w, k) => ({ label: `Watched screen ${k + 1}: ${w.action}`, mediaType: "image/png" as const, data: w.png.toString("base64") })),
          { label: "The screen now", mediaType: "image/png", data: png.toString("base64") },
        ],
        meta: { node: n.name, purpose: "perform" },
      });
      const shown = watched;
      watched = [];
      const a = parseAction(reply);
      if (!a) {
        if (++unread >= 3) return run({ ok: false, why: `the agent's replies had no action: ${reply.trim().slice(0, 300)}`, final: png, steps });
        history.push("(your reply had no JSON action on its last line: answer with one)");
        continue;
      }
      if (a.do === "stop") return { ...run({ ok: false, why: a.question ?? "the agent stopped", final: png, steps }), stop: a.question ?? "the agent could not perform this" };
      // Not something to ask the spec: this machine can't perform it, and one that can will. Nothing here proves it, so
      // no screens are kept.
      if (a.do === "elsewhere") {
        const needs = (a.needs ?? "").trim() || "another platform";
        return run({ ok: false, why: a.why ?? `needs ${needs}`, final: null, steps: [], elsewhere: needs });
      }
      if (a.do === "done") {
        const made = (Array.isArray(a.data) ? a.data : []).filter((x): x is string => typeof x === "string" && !!x.trim()).map((x) => x.trim());
        // A Then seen only while watching (a notification that has since gone) ends on the watched screen it was seen on.
        const on = typeof a.screen === "number" && Number.isInteger(a.screen) ? shown[a.screen - 1] : undefined;
        return run({ ok: a.pass === true, why: a.why ?? (a.pass ? "its Then holds" : "its Then does not hold"), final: on ? on.png : png, steps, data: made });
      }
      const label = describe(a);
      const into = a.name ?? a.text;
      if ((a.do === "fill" || a.do === "type" || a.do === "select") && a.value) typed.push(`${a.do === "select" ? "chose" : "typed"} ${quote(a.value)}${into ? ` ${a.do === "select" ? "in" : "into"} ${quote(into)}` : ""}`);
      // The screen before this action is a step, unless it is the one the last step shows.
      const s = sig(png);
      if (s !== last) { steps.push({ action: label, png }); last = s; }
      else if (steps.length) steps.at(-1)!.action = label;
      let result: string;
      if (a.do === "pass") {
        const ms = passOf(a);
        if (!spec?.clock?.pass) result = `failed: this app's clock is not ail's to move (no run.${opts.run?.name ?? "app"}.clock.pass)`;
        else if (!ms) result = `failed: give how long, as "duration": "1 h" or "5 min"`;
        else { const r = clockCmd("pass", passVars(ms)); result = r.ok ? "done" : `failed: ${r.output.split("\n")[0]}`; }
      } else {
        try { result = await surface.act(a); }
        catch (e) { result = `failed: ${(e as Error).message.split("\n")[0]}`; }
      }
      // What worked is what a replay does again; what failed changed nothing.
      if (!result.startsWith("failed")) { const { note: _n, why: _w, ...done } = a; trace.push(done); }
      if (a.watch && a.watch > 0 && !result.startsWith("failed")) {
        const total = Math.min(a.watch, MAX_WATCH.ms), every = Math.max(200, a.every ?? 500);
        const t0 = Date.now();
        for (let k = 1; k <= MAX_WATCH.screens && k * every <= total; k++) {
          await surface.wait(Math.max(0, t0 + k * every - Date.now()));
          const frame = await surface.shot();
          watched.push({ action: `${secs(Date.now() - t0)} after ${label}`, png: frame, watched: true });
        }
        steps.push(...watched);
        last = watched.length ? sig(watched.at(-1)!.png) : last;
        result += `; then you watched ${watched.length} screen(s), shown to you now`;
      }
      opts.log?.(`  ${n.name} · ${task.title}: ${label} (${result})`);
      history.push(`${label}${a.note ? ` (you noted: ${a.note})` : ""} → ${result}`);
    }
    await surface.settle();
    return run({ ok: false, why: `not decided after ${max} actions`, final: await surface.shot(), steps });
  } finally {
    await surface.close();
  }
}

/** Perform every task of a node, one after the other. A STOP ends the node: the spec must answer it first. */
export async function performNode(p: Project, n: AilNode, opts: PerformWhere & { provider: Provider; parts?: boolean; log?: (s: string) => void; replayed?: Map<string, ScenarioRun> }): Promise<Performance> {
  const runs: ScenarioRun[] = [];
  const pages = opts.parts ? partPages(n) : [];
  for (const [i, task] of tasksOf(n).entries()) {
    // A scenario the spec says runs on another platform is left for it without asking a model.
    // A scenario a replay showed holds needs no agent (replay.ts).
    const replayed = opts.replayed?.get(task.title);
    if (replayed) { runs.push(replayed); continue; }
    const r = task.on && !task.on.includes(process.platform)
      ? { title: task.title, text: task.text, ok: false, why: `the spec performs it on ${task.on.map((x) => platformName(x)).join(" or ")}; this machine is ${platformName()}`, final: null, steps: [], elsewhere: task.on.map((x) => platformName(x)).join(" or ") }
      : await performScenario(p, n, task, { ...opts, page: pages[i]?.path });
    opts.log?.(`${n.name} · ${task.title}: ${r.ok ? "holds" : r.stop ? `STOP: ${r.stop}` : r.elsewhere ? `not performed here: needs ${r.elsewhere} (${r.why})` : `fails: ${r.why}`}`);
    if (r.stop) return { node: n.name, runs: [...runs, r], stop: r.stop };
    runs.push(r);
  }
  return { node: n.name, runs };
}

/** What writeScreens wrote for one scenario: its folder, its final screen, its steps and its markdown. */
export interface WrittenScenario {
  node: string; test: string; text?: string; dir: string; file: string; doc: string;
  ok: boolean; why: string; data?: string[]; steps?: { action: string; file: string; watched?: boolean }[];
  /** Performed by a replay of an agent's earlier steps, not by an agent. */
  replayed?: boolean;
}

/**
 * Write a performance into `dir`, a folder per scenario (<nn>-<scenario>/): the screen before each action as
 * step-<kk>.png, the screen it decided on as final.png, and README.md, which tells the scenario with them.
 */
export function writeScreens(n: AilNode, perf: Performance, dir: string, slug: (s: string) => string): WrittenScenario[] {
  mkdirSync(dir, { recursive: true });
  // Numbered by the scenario's place in the node, so one performed elsewhere leaves its number to it (saveScreens).
  return perf.runs.map((r, i) => ({ r, i })).filter(({ r }) => r.final).map(({ r, i }) => {
    const at = join(dir, `${String(i + 1).padStart(2, "0")}-${slug(r.title)}`);
    mkdirSync(at, { recursive: true });
    const steps = r.steps.map((st, k) => {
      const f = join(at, `step-${String(k + 1).padStart(2, "0")}.png`);
      writeFileSync(f, st.png);
      return { action: st.action, file: f, ...(st.watched ? { watched: true } : {}) };
    });
    const file = join(at, "final.png");
    writeFileSync(file, r.final!);
    // The actions a replay does again: a passing scenario's, from the agent, or carried over from the replay itself.
    if (r.ok && r.trace?.length) writeFileSync(join(at, "actions.json"), JSON.stringify(r.trace, null, 1) + "\n");
    const doc = join(at, "README.md");
    const w: WrittenScenario = { node: n.name, test: r.title, ...(r.text ? { text: r.text } : {}), dir: at, file, doc, ok: r.ok, why: r.why, ...(r.data?.length ? { data: r.data } : {}), ...(steps.length ? { steps } : {}), ...(r.replayed ? { replayed: true } : {}) };
    writeFileSync(doc, scenarioDoc(w));
    return w;
  });
}

const escMd = (x: string) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * A scenario's README.md: what was asked, the verdict, the test data, and every step with the screen it was taken on,
 * then the final screen. Images are linked by file name, relative to the folder: a pull request's description shows the
 * same text with each link pointed at the commit (report.ts).
 */
export function scenarioDoc(w: Omit<WrittenScenario, "doc">): string {
  const img = (f: string, alt: string) => `<img src="${basename(f)}" width="${shownWidth(f)}" alt="${escMd(alt).replace(/"/g, "&quot;")}">`;
  const out = [`# ${w.node} · ${w.test}`, "", `${w.ok ? "✅ **Holds.**" : "❌ **Does not hold.**"} ${escMd(w.why)}`, ""];
  out.push(w.replayed
    ? "_A replay of the steps an agent took when it last performed this did them again in the running app, and a model judged the screen it ended on. The replay was generated from those steps: nobody wrote a test for it._"
    : "_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._", "");
  if (w.text) out.push("**The scenario**", "", "```gherkin", w.text.trim(), "```", "");
  out.push("**Test data**", "");
  if (w.data?.length) for (const d of w.data) out.push(`- ${escMd(d)}`);
  else out.push((w.steps ?? []).length ? "- nothing typed or made beyond what the steps below show" : "- none: the scenario starts from the app as it opens");
  out.push("");
  const steps = w.steps ?? [];
  out.push(`**Steps** (${steps.length})`, "");
  if (!steps.length) out.push("The agent took no action: it judged the screen the app opened on.", "");
  if (steps.length) out.push("_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._", "");
  const captions = afterCaptions(steps);
  steps.forEach((t, k) => out.push(`${k + 1}. ${escMd(captions[k]!)}<br>`, `   ${img(t.file, `step ${k + 1}: ${captions[k]}`)}`, ""));
  const last = lastAction(steps);
  out.push(`**The screen it ended on**${last ? `, after: ${escMd(last)}` : ""}`, "", img(w.file, `${w.test}: the final screen`), "");
  return out.join("\n");
}
