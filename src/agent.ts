// Verifying nodes by agent, as `ail build` and `ail adopt` do: start the app as
// the config's `run` says, open it in a browser, have an agent perform each
// node's scenarios (perform.ts), save what it saw beside each spec (shots.ts),
// have a model compare the final screens with the node's look (look.ts), and
// stop the app. Each node's verdict is its `tests` check (verify.ts).
import type { AilNode } from "./parse.ts";
import { agentVerified, type Project, type RunSpec } from "./project.ts";
import { isPart } from "./parts.ts";
import type { Provider } from "./providers/index.ts";
import { hasLook, judgeShots } from "./look.ts";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { performNode, writeScreens, type Performance } from "./perform.ts";
import { saveScreens, slugOf } from "./shots.ts";
import type { AgentVerdicts, Check } from "./verify.ts";
import { startApp } from "./run.ts";
import { mapLimit } from "./compile.ts";

export interface AgentRun {
  /** Each node's `tests` check: what the agent found, and whether its screens match its look. */
  verdicts: AgentVerdicts;
  /** Questions the spec must answer before a node can be performed. */
  stops: Map<string, string>;
  /** What the agent found wrong with each node that failed, as feedback for a rebuild. */
  failures: Map<string, string>;
  /** Why nothing could be performed (no app to run, no browser), if so. */
  error?: string;
}

/** Where the app answers, for the browser: `url`, else `ready` when it is a URL, else AIL_APP_URL in its env. */
export function appUrl(spec: RunSpec): string | null {
  if (spec.url) return spec.url;
  if (spec.ready && /^https?:\/\//.test(spec.ready)) return spec.ready;
  return spec.env?.AIL_APP_URL ?? null;
}

/** What an agent's performance (and the look's verdict) mean for a node: its `tests` check. */
export function verdictOf(perf: Performance, look?: { ok: boolean; problems: string[] }, parts = false): Check {
  const tests = perf.runs.map((r) => ({ name: r.title, ok: r.ok }));
  const failed = perf.runs.filter((r) => !r.ok);
  const problems = [
    ...(perf.stop ? [`STOP: ${perf.stop}`] : []),
    ...failed.filter((r) => !perf.stop || r.title !== perf.runs.at(-1)?.title).map((r) => `✗ ${r.title}: ${r.why}`),
    ...(look && !look.ok ? look.problems.map((x) => `✗ look: ${x}`) : []),
  ];
  if (problems.length) return { kind: "tests", ok: false, severity: "error", detail: problems.join("\n"), tests };
  return { kind: "tests", ok: true, severity: "error", detail: `${tests.length} scenario(s) hold, performed by an agent ${parts ? "on the parts site" : "in the app"}${look ? "; its screens match its look" : ""}`, tests };
}

/**
 * Start the app named `app` in the config's `run`, have an agent perform the scenarios of `nodes` (those an agent
 * verifies), save their screens, compare them with each node's look (unless `look` is false), and stop the app.
 */
export async function verifyByAgent(p: Project, nodes: AilNode[], opts: {
  app: string; provider: Provider; look?: boolean; jobs?: number; log?: (s: string) => void;
}): Promise<AgentRun> {
  const log = opts.log ?? (() => {});
  const run: AgentRun = { verdicts: new Map(), stops: new Map(), failures: new Map() };
  const todo = nodes.filter(agentVerified);
  if (!todo.length) return run;
  // Parts are performed on the parts site (parts.ts), everything else in the app: each is started only when needed.
  const groups = [
    { name: opts.app, what: "the app", nodes: todo.filter((n) => !isPart(n)) },
    { name: "parts", what: "the parts site", nodes: todo.filter(isPart) },
  ].filter((g) => g.nodes.length);
  const sites: { name: string; what: string; nodes: AilNode[]; url: string }[] = [];
  for (const g of groups) {
    const spec = p.config.run?.[g.name];
    const names = g.nodes.map((n) => n.name).join(", ");
    const problem = !spec
      ? g.name === "parts"
        ? `${names} ${g.nodes.length > 1 ? "are parts" : "is a part"} (${g.nodes.length > 1 ? "they take" : "it takes"} props), so an agent performs ${g.nodes.length > 1 ? "their" : "its"} scenarios on the parts site, one page per scenario; ail.config.json has no run.parts saying how to start it. Add it (its start command, and the URL it answers at as ready or url), with path.stage and path.parts in the target, and build again`
        : `ail.config.json has no run.${g.name} saying how to start the app, so no agent can perform the scenarios of ${names}. Add it (its start command, and the URL it answers at as ready or url) and build again`
      : !appUrl(spec) ? `run.${g.name} in ail.config.json gives no URL to open ${g.what} at: add url (or a ready URL)` : null;
    if (problem) {
      if (groups.length === 1) return { ...run, error: problem };
      for (const n of g.nodes) run.verdicts.set(n.name, { kind: "tests", ok: false, severity: "error", detail: problem });
      continue;
    }
    sites.push({ ...g, url: appUrl(spec!)! });
  }
  if (!sites.length) return run;
  let chromium: typeof import("playwright").chromium;
  try { ({ chromium } = await import("playwright")); }
  catch { return { ...run, error: "an agent performs scenarios in a browser, which needs Playwright: run `bun add -g playwright` and `bunx playwright install chromium`" }; }
  const apps: { stop: () => void }[] = [];
  for (const site of sites) {
    try { apps.push(await startApp(p, p.config.run![site.name]!, log, site.what)); }
    catch (e) { for (const a of apps) a.stop(); return { ...run, error: (e as Error).message }; }
  }
  const browser = await chromium.launch(process.env.AIL_CHROMIUM ? { executablePath: process.env.AIL_CHROMIUM } : {});
  // Nothing in the project changes while the app runs: it may show the project's own files (a page that shows its
  // screenshots does), and a dev server would rebuild from them mid-run. The screens wait outside it until the app stops.
  const stage = mkdtempSync(join(tmpdir(), "ail-perform-"));
  const done: Performance[] = [];
  try {
    await mapLimit(sites.flatMap((s) => s.nodes.map((n) => ({ n, site: s }))), opts.jobs ?? 4, async ({ n, site }) => {
      const parts = site.name === "parts";
      log(`${n.name}: an agent performs its scenarios ${parts ? "on the parts site" : "in the app"} (${site.url})`);
      let perf: Performance;
      try { perf = await performNode(p, n, { provider: opts.provider, browser, url: site.url, parts, log }); }
      catch (e) { run.verdicts.set(n.name, { kind: "tests", ok: false, severity: "error", detail: `the agent could not perform its scenarios: ${(e as Error).message}` }); return; }
      const shots = writeScreens(n, perf, join(stage, n.name), slugOf);
      // A STOP leaves the node's screens as they were: its scenarios were not all performed.
      if (!perf.stop) done.push(perf);
      let look: { ok: boolean; problems: string[] } | undefined;
      if (opts.look !== false && hasLook(n) && !perf.stop && perf.runs.every((r) => r.ok) && shots.length) {
        try { look = await judgeShots(p, n, shots, opts.provider, log); }
        catch (e) { look = { ok: false, problems: [`its screens were not compared with its look: ${(e as Error).message}`] }; }
        log(`${n.name}: ${look.ok ? `${shots.length} screen(s) match its look` : "its screens don't match its look"}`);
      }
      const verdict = verdictOf(perf, look, parts);
      run.verdicts.set(n.name, verdict);
      if (perf.stop) run.stops.set(n.name, perf.stop);
      else if (!verdict.ok) run.failures.set(n.name, verdict.detail);
    });
  } finally {
    await browser.close();
    for (const a of apps) a.stop();
    rmSync(stage, { recursive: true, force: true });
  }
  for (const perf of done) saveScreens(p, p.nodes.get(perf.node)!, perf);
  return run;
}
