// An agent performs a node's scenarios in the running app. AIL writes no test
// for a node with a look, a flow or the root (project.ts, agentVerified):
// whenever one needs verifying again, an agent opens the app in a browser,
// sets up what each scenario's Given describes through the app itself, does
// what its When says, and decides whether its Then holds. It sees the screen
// and the page's accessibility tree, and answers with one action at a time,
// which ail carries out with Playwright. The screen before each action is a
// step, and the screen the agent decides on is the final one: both are saved,
// so the proof shows how the agent got the app there, not only where it ended.
import { partPages } from "./parts.ts";
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { afterCaptions, lastAction, shownWidth } from "./captions.ts";
import { basename, join } from "node:path";
import { specText, type AilNode } from "./parse.ts";
import { ancestors, type Project } from "./project.ts";
import type { Provider } from "./providers/index.ts";
import { loadPrompt } from "./verify.ts";

/** What a node's agent must prove: each scenario, and each verify item. */
export interface Task { title: string; text: string }

/** One action of the agent, as it answers. */
export interface Action {
  do: "click" | "fill" | "press" | "select" | "hover" | "scroll" | "goto" | "wait" | "resize" | "done" | "stop";
  role?: string; name?: string; text?: string; nth?: number;
  value?: string; key?: string; path?: string; ms?: number; width?: number; height?: number;
  pass?: boolean; why?: string; question?: string; note?: string;
  /** With done: the test data the agent made in the app to set the scenario up (records, accounts, moves), one line each. */
  data?: string[];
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
export interface ScenarioRun { title: string; text?: string; ok: boolean; why: string; final: Buffer | null; steps: PerformedStep[]; data?: string[] }

export interface Performance { node: string; runs: ScenarioRun[]; stop?: string }

/** At most this many actions per scenario; then it has failed. */
export const MAX_ACTIONS = 30;
/** At most this long, and this many screens, watched after one action. */
export const MAX_WATCH = { ms: 10000, screens: 16 };
/** The viewport the agent sees, and the screens are saved at. */
export const VIEWPORT = { width: 1024, height: 768 };

/** A node's scenarios and verify items, each as a task for the agent. */
export function tasksOf(n: AilNode): Task[] {
  const scenarios = n.scenarios.map((s) => ({ title: s.title, text: [`Scenario: ${s.title}`, ...s.steps].join("\n") }));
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
  const on = what ? ` ${quote(what)}` : "";
  switch (a.do) {
    case "click": return `click${on}`;
    case "fill": return `type ${quote(a.value ?? "")}${what ? ` into${on}` : ""}`;
    case "press": return `press ${a.key ?? "a key"}${what ? ` on${on}` : ""}`;
    case "select": return `choose ${quote(a.value ?? "")}${what ? ` in${on}` : ""}`;
    case "hover": return `hover over${on}`;
    case "scroll": return `scroll to${on}`;
    case "goto": return `go to ${a.path ?? "/"}`;
    case "wait": return `wait ${secs(a.ms ?? 1000)}`;
    case "resize": return `make the window ${a.width ?? VIEWPORT.width} × ${a.height ?? VIEWPORT.height}`;
    default: return a.do;
  }
}

const secs = (ms: number) => `${Math.round(ms / 100) / 10} s`;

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
  switch (a.do) {
    case "goto": await page.goto(new URL(a.path ?? "/", baseUrl).toString(), { waitUntil: "load" }); return "done";
    case "wait": await page.waitForTimeout(Math.min(Math.max(a.ms ?? 1000, 0), 15000)); return "done";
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

/** The text that tells the agent what to prove, where, and what it did so far. */
export function performTask(p: Project, n: AilNode, task: Task, url: string, at: string, history: string[], aria: string, page?: string): string {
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
    ] : [
      `## The app`,
      `It runs at ${url}. The page now open is ${at}.`,
    ]),
    "",
    "## What you did so far",
    ...(history.length ? history.map((h, i) => `${i + 1}. ${h}`) : [page ? "Nothing yet: the scenario's page has just opened." : "Nothing yet: the app has just opened."]),
    "",
    "## The page now",
    "The screenshot attached above shows the screen. Its accessibility tree:",
    "```", aria || "(empty)", "```",
    "",
    "Reply with your next action, as one JSON object on the last line.",
  ].join("\n");
}

const sig = (png: Buffer) => createHash("sha256").update(png).digest("hex");

/** Perform one task in a fresh browser context, from the app's start page. */
export async function performScenario(p: Project, n: AilNode, task: Task, opts: { provider: Provider; browser: Browser; url: string; page?: string; log?: (s: string) => void }): Promise<ScenarioRun & { stop?: string }> {
  // A part starts on its scenario's page of the parts site; anything else on the app's start page.
  const start = opts.page ? new URL(opts.page.replace(/^\//, ""), opts.url.endsWith("/") ? opts.url : `${opts.url}/`).toString() : opts.url;
  // A person's browser lets a page they act in write to the clipboard; a headless one only does when it is granted.
  const context = await opts.browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 1, permissions: ["clipboard-read", "clipboard-write"] });
  const page = await context.newPage();
  const history: string[] = [];
  const steps: PerformedStep[] = [];
  const typed: string[] = [];
  const run = (r: Omit<ScenarioRun, "title" | "text">) => {
    const data = [...new Set([...typed, ...(r.data ?? [])])];
    return { ...r, title: task.title, text: task.text, ...(data.length ? { data } : {}) };
  };
  let last: string | null = null, unread = 0;
  let watched: PerformedStep[] = [];
  try {
    await page.goto(start, { waitUntil: "load", timeout: 30000 });
    for (let turn = 0; turn < MAX_ACTIONS; turn++) {
      await settle(page);
      const png = await page.screenshot({ animations: "disabled" });
      const reply = await opts.provider.complete({
        system: loadPrompt("perform-scenario"),
        prompt: performTask(p, n, task, opts.url, page.url(), history, await tree(page), opts.page && start),
        images: [
          ...watched.map((w) => ({ label: `While you watched: ${w.action}`, mediaType: "image/png" as const, data: w.png.toString("base64") })),
          { label: "The screen now", mediaType: "image/png", data: png.toString("base64") },
        ],
        meta: { node: n.name, purpose: "perform" },
      });
      watched = [];
      const a = parseAction(reply);
      if (!a) {
        if (++unread >= 3) return run({ ok: false, why: `the agent's replies had no action: ${reply.trim().slice(0, 300)}`, final: png, steps });
        history.push("(your reply had no JSON action on its last line: answer with one)");
        continue;
      }
      if (a.do === "stop") return { ...run({ ok: false, why: a.question ?? "the agent stopped", final: png, steps }), stop: a.question ?? "the agent could not perform this" };
      if (a.do === "done") {
        const made = (Array.isArray(a.data) ? a.data : []).filter((x): x is string => typeof x === "string" && !!x.trim()).map((x) => x.trim());
        return run({ ok: a.pass === true, why: a.why ?? (a.pass ? "its Then holds" : "its Then does not hold"), final: png, steps, data: made });
      }
      const label = describe(a);
      if ((a.do === "fill" || a.do === "select") && a.value) typed.push(`${a.do === "fill" ? "typed" : "chose"} ${quote(a.value)}${a.name ?? a.text ? ` ${a.do === "fill" ? "into" : "in"} ${quote((a.name ?? a.text)!)}` : ""}`);
      // The screen before this action is a step, unless it is the one the last step shows.
      const s = sig(png);
      if (s !== last) { steps.push({ action: label, png }); last = s; }
      else if (steps.length) steps.at(-1)!.action = label;
      let result: string;
      try { result = await act(page, a, opts.url); }
      catch (e) { result = `failed: ${(e as Error).message.split("\n")[0]}`; }
      if (a.watch && a.watch > 0 && !result.startsWith("failed")) {
        const total = Math.min(a.watch, MAX_WATCH.ms), every = Math.max(200, a.every ?? 500);
        const t0 = Date.now();
        for (let k = 1; k <= MAX_WATCH.screens && k * every <= total; k++) {
          await page.waitForTimeout(Math.max(0, t0 + k * every - Date.now()));
          const frame = await page.screenshot({ animations: "disabled" });
          watched.push({ action: `${secs(Date.now() - t0)} after ${label}`, png: frame, watched: true });
        }
        steps.push(...watched);
        last = watched.length ? sig(watched.at(-1)!.png) : last;
        result += `; then you watched ${watched.length} screen(s), shown to you now`;
      }
      opts.log?.(`  ${n.name} · ${task.title}: ${label} (${result})`);
      history.push(`${label}${a.note ? ` (you noted: ${a.note})` : ""} → ${result}`);
    }
    await settle(page);
    return run({ ok: false, why: `not decided after ${MAX_ACTIONS} actions`, final: await page.screenshot({ animations: "disabled" }), steps });
  } finally {
    await context.close();
  }
}

/** Perform every task of a node, one after the other. A STOP ends the node: the spec must answer it first. */
export async function performNode(p: Project, n: AilNode, opts: { provider: Provider; browser: Browser; url: string; parts?: boolean; log?: (s: string) => void }): Promise<Performance> {
  const runs: ScenarioRun[] = [];
  const pages = opts.parts ? partPages(n) : [];
  for (const [i, task] of tasksOf(n).entries()) {
    const r = await performScenario(p, n, task, { ...opts, page: pages[i]?.path });
    opts.log?.(`${n.name} · ${task.title}: ${r.ok ? "holds" : r.stop ? `STOP: ${r.stop}` : `fails: ${r.why}`}`);
    if (r.stop) return { node: n.name, runs: [...runs, r], stop: r.stop };
    runs.push(r);
  }
  return { node: n.name, runs };
}

/** What writeScreens wrote for one scenario: its folder, its final screen, its steps and its markdown. */
export interface WrittenScenario {
  node: string; test: string; text?: string; dir: string; file: string; doc: string;
  ok: boolean; why: string; data?: string[]; steps?: { action: string; file: string; watched?: boolean }[];
}

/**
 * Write a performance into `dir`, a folder per scenario (<nn>-<scenario>/): the screen before each action as
 * step-<kk>.png, the screen it decided on as final.png, and README.md, which tells the scenario with them.
 */
export function writeScreens(n: AilNode, perf: Performance, dir: string, slug: (s: string) => string): WrittenScenario[] {
  mkdirSync(dir, { recursive: true });
  return perf.runs.filter((r) => r.final).map((r, i) => {
    const at = join(dir, `${String(i + 1).padStart(2, "0")}-${slug(r.title)}`);
    mkdirSync(at, { recursive: true });
    const steps = r.steps.map((st, k) => {
      const f = join(at, `step-${String(k + 1).padStart(2, "0")}.png`);
      writeFileSync(f, st.png);
      return { action: st.action, file: f, ...(st.watched ? { watched: true } : {}) };
    });
    const file = join(at, "final.png");
    writeFileSync(file, r.final!);
    const doc = join(at, "README.md");
    const w: WrittenScenario = { node: n.name, test: r.title, ...(r.text ? { text: r.text } : {}), dir: at, file, doc, ok: r.ok, why: r.why, ...(r.data?.length ? { data: r.data } : {}), ...(steps.length ? { steps } : {}) };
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
  out.push("_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._", "");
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
