// Verifying nodes by agent, as `ail build` and `ail adopt` do: start the app as
// the config's `run` says (or as a model works out, launch.ts), open it in a
// browser or, for a desktop app, on its display, have an agent perform each
// node's scenarios (perform.ts), save what it saw beside each spec (shots.ts),
// have a model compare the final screens with the node's look (look.ts), and
// stop the app. Each node's verdict is its `tests` check (verify.ts).
import type { AilNode } from "./parse.ts";
import { agentVerified, type Project } from "./project.ts";
import { isPart } from "./parts.ts";
import type { Provider } from "./providers/index.ts";
import { hasLook, judgeShots } from "./look.ts";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { performNode, writeScreens, type Performance, type ScenarioRun } from "./perform.ts";
import { refreshReplay, replayNode } from "./replay.ts";
import { saveScreens, slugOf } from "./shots.ts";
import type { AgentVerdicts, Check } from "./verify.ts";
import { mapLimit } from "./compile.ts";
import { appUrl, launchApp, type Launched } from "./launch.ts";
import { harnessKeys, recordHarness, runSmoke, smoked } from "./harness.ts";

export { appUrl };

export interface AgentRun {
  /** Each node's `tests` check: what the agent found, and whether its screens match its look. */
  verdicts: AgentVerdicts;
  /** Questions the spec must answer before a node can be performed. */
  stops: Map<string, string>;
  /** What the agent found wrong with each node that failed, as feedback for a rebuild. */
  failures: Map<string, string>;
  /** Why nothing could be performed (the app could not be started, its smoke check failed, no browser), if so. */
  error?: string;
}

/**
 * Start the app, run its smoke check and record it when it passes. Throws when the app doesn't start or the check
 * fails, having stopped it: no agent should start in a harness that doesn't work.
 */
async function startChecked(p: Project, name: string, opts: { provider?: Provider; log: (s: string) => void; what: string }): Promise<Launched> {
  const app = await launchApp(p, name, opts);
  if (!smoked(app.spec)) return app;
  const r = runSmoke(p, app.spec, app.env, opts.log);
  if (!r.ok) { app.stop(); throw new Error(`the smoke check of ${opts.what}'s harness (run.${name}.smoke) failed, so no agent performed in it:\n${r.output}`); }
  opts.log(`${opts.what}: its harness works (smoke check passed)`);
  return app;
}

/** Record the harness of each app whose smoke check passed, once it has stopped (writing the lock is a change to the project). */
function recordSmoked(p: Project, names: string[]) {
  const keys = harnessKeys(p);
  for (const name of names) { const k = keys?.get(name); if (k && smoked(p.config.run?.[name])) recordHarness(p, name, k); }
}

/**
 * Run the smoke check of each named app's harness on its own: start it, check it, stop it. For a build in which only
 * the harness changed: no model and no agent are needed. Returns each failure.
 */
export async function smokeOnly(p: Project, names: string[], log: (s: string) => void = () => {}): Promise<Map<string, string>> {
  const failed = new Map<string, string>();
  const passed: string[] = [];
  for (const name of names) {
    const what = name === "parts" ? "the parts site" : name === "legacy" ? "the existing app" : "the app";
    try { const app = await startChecked(p, name, { log, what }); app.stop(); passed.push(name); }
    catch (e) { failed.set(name, (e as Error).message); }
  }
  recordSmoked(p, passed);
  return failed;
}

/**
 * What an agent's performance (and the look's verdict) mean for a node: its `tests` check. A scenario this machine
 * can't perform neither holds nor fails: the check stands on the others, and lists it with what it needs.
 */
export function verdictOf(perf: Performance, look?: { ok: boolean; problems: string[] }, parts = false): Check {
  const performed = perf.runs.filter((r) => !r.elsewhere);
  const elsewhere = perf.runs.filter((r) => r.elsewhere).map((r) => ({ test: r.title, needs: r.elsewhere! }));
  const tests = performed.map((r) => ({ name: r.title, ok: r.ok }));
  const failed = performed.filter((r) => !r.ok);
  const away = elsewhere.length ? { elsewhere } : {};
  const problems = [
    ...(perf.stop ? [`STOP: ${perf.stop}`] : []),
    ...failed.filter((r) => !perf.stop || r.title !== perf.runs.at(-1)?.title).map((r) => `✗ ${r.title}: ${r.why}`),
    ...(look && !look.ok ? look.problems.map((x) => `✗ look: ${x}`) : []),
  ];
  if (problems.length) return { kind: "tests", ok: false, severity: "error", detail: problems.join("\n"), tests, ...away };
  const left = elsewhere.length ? `; ${elsewhere.length} not performed here: ${elsewhere.map((e) => `${e.test} (needs ${e.needs})`).join(", ")}` : "";
  return { kind: "tests", ok: true, severity: "error", detail: `${tests.length} scenario(s) hold, performed by an agent ${parts ? "on the parts site" : "in the app"}${look ? "; its screens match its look" : ""}${left}`, tests, ...away };
}

/**
 * Start the app named `app` in the config's `run`, have an agent perform the scenarios of `nodes` (those an agent
 * verifies), save their screens, compare them with each node's look (unless `look` is false), and stop the app.
 */
export async function verifyByAgent(p: Project, nodes: AilNode[], opts: {
  app: string; provider: Provider; look?: boolean; jobs?: number; log?: (s: string) => void;
  /** Replay scenarios from their earlier steps before an agent performs them (default true). */
  replay?: boolean;
}): Promise<AgentRun> {
  const log = opts.log ?? (() => {});
  const run: AgentRun = { verdicts: new Map(), stops: new Map(), failures: new Map() };
  const todo = nodes.filter(agentVerified);
  if (!todo.length) return run;
  // Parts are performed on the parts site (parts.ts) when the target has one, else in the app like everything else.
  const partsSite = !!(p.target?.settings["path.stage"] && p.target?.settings["path.parts"]);
  const groups = [
    { name: opts.app, what: "the app", nodes: todo.filter((n) => !partsSite || !isPart(n)) },
    { name: "parts", what: "the parts site", nodes: partsSite ? todo.filter(isPart) : [] },
  ].filter((g) => g.nodes.length);
  const sites: { name: string; what: string; nodes: AilNode[]; app: Launched }[] = [];
  const stopAll = () => { for (const s of sites) s.app.stop(); };
  for (const g of groups) {
    try { sites.push({ ...g, app: await startChecked(p, g.name, { provider: opts.provider, log, what: g.what }) }); }
    catch (e) {
      const problem = (e as Error).message;
      if (groups.length === 1) { stopAll(); return { ...run, error: problem }; }
      for (const n of g.nodes) run.verdicts.set(n.name, { kind: "tests", ok: false, severity: "error", detail: problem });
    }
  }
  if (!sites.length) return run;
  let browser: import("playwright").Browser | null = null;
  if (sites.some((s) => s.app.url)) {
    let chromium: typeof import("playwright").chromium;
    try { ({ chromium } = await import("playwright")); }
    catch { stopAll(); return { ...run, error: "an agent performs a web app's scenarios in a browser, which needs Playwright: run `bun add -g playwright` and `bunx playwright install chromium`" }; }
    browser = await chromium.launch(process.env.AIL_CHROMIUM ? { executablePath: process.env.AIL_CHROMIUM } : {});
  }
  // Nothing in the project changes while the app runs: it may show the project's own files (a page that shows its
  // screenshots does), and a dev server would rebuild from them mid-run. The screens wait outside it until the app stops.
  const stage = mkdtempSync(join(tmpdir(), "ail-perform-"));
  const done: Performance[] = [];
  const perform = async ({ n, site }: { n: AilNode; site: (typeof sites)[number] }) => {
    const parts = site.name === "parts";
    const where = site.app.url ?? `display ${site.app.display}`;
    log(`${n.name}: an agent performs its scenarios ${parts ? "on the parts site" : "in the app"} (${where})`);
    let perf: Performance;
    // In a browser, scenarios with steps from an earlier pass are replayed first: a model judges only their screens.
    const replays = site.app.url && !parts && opts.replay !== false;
    let replayed = new Map<string, ScenarioRun>();
    if (replays) {
      try { replayed = await replayNode(p, n, site.app.url!, opts.provider, log); }
      catch (e) { log(`${n.name}: its replay could not run (${(e as Error).message}); an agent performs its scenarios`); }
    }
    try { perf = await performNode(p, n, { provider: opts.provider, ...(site.app.url ? { browser: browser!, url: site.app.url } : { display: site.app.display }), actions: site.app.spec.actions, run: { name: site.name, spec: site.app.spec, env: site.app.env }, parts, log, replayed }); }
    catch (e) { run.verdicts.set(n.name, { kind: "tests", ok: false, severity: "error", detail: `the agent could not perform its scenarios: ${(e as Error).message}` }); return; }
    // Steps an agent took that passed write the replay again, so the next build replays them.
    if (replays && !perf.stop && perf.runs.some((r) => r.ok && r.trace?.length && !r.replayed)) {
      try { const said = await refreshReplay(p, n, perf.runs, site.app.url!, opts.provider); if (said) log(`${n.name}: ${said}`); }
      catch (e) { log(`${n.name}: no replay (${(e as Error).message})`); }
    }
    const shots = writeScreens(n, perf, join(stage, n.name), slugOf);
    // A STOP leaves the node's screens as they were: its scenarios were not all performed.
    if (!perf.stop) done.push(perf);
    let look: { ok: boolean; problems: string[] } | undefined;
    if (opts.look !== false && hasLook(n) && !perf.stop && perf.runs.every((r) => r.ok || r.elsewhere) && shots.length) {
      try { look = await judgeShots(p, n, shots, opts.provider, log); }
      catch (e) { look = { ok: false, problems: [`its screens were not compared with its look: ${(e as Error).message}`] }; }
      log(`${n.name}: ${look.ok ? `${shots.length} screen(s) match its look` : "its screens don't match its look"}`);
    }
    const verdict = verdictOf(perf, look, parts);
    run.verdicts.set(n.name, verdict);
    if (perf.stop) run.stops.set(n.name, perf.stop);
    else if (!verdict.ok) run.failures.set(n.name, verdict.detail);
  };
  try {
    // A browser gives each scenario its own context, so several run at once; a desktop app has one screen, so its
    // nodes take turns on it.
    await Promise.all(sites.map((site) => mapLimit(site.nodes.map((n) => ({ n, site })), site.app.url ? opts.jobs ?? 4 : 1, perform)));
  } finally {
    await browser?.close();
    stopAll();
    rmSync(stage, { recursive: true, force: true });
  }
  for (const perf of done) saveScreens(p, p.nodes.get(perf.node)!, perf);
  recordSmoked(p, sites.map((s) => s.name));
  return run;
}
