// `ail build`, shared by the CLI and the plugin's MCP server: compile what
// changed (when a model is available), then check it. The spec and whether the
// code is built from it are checked in full; a node's checks run only when
// something they test changed since they last passed (checked.ts). A node with
// a look, a flow or the root has no test code: an agent performs its scenarios
// in the app run.app starts, and a model compares the screens with its look
// (agent.ts). Without a model, a node that needs an agent fails the build: its
// last verification, recorded in the lock, no longer holds for what it is now.
import { formatCheck, runCheck, type CheckReport } from "./check.ts";
import { checksToDerive, compile, derive, writeGlue, type CompileOutcome } from "./compile.ts";
import { diverge, formatDiverge } from "./diverge.ts";
import { formatDiagnostics, lint } from "./lint.ts";
import { intentChanged, plan, upgradeLock } from "./plan.ts";
import { agentVerified, isCompilable, type Project } from "./project.ts";
import { getProvider, modelUnavailable, resolveModels } from "./providers/index.ts";
import { relocateShots, orphanShots, clearShots, upgradeShots } from "./shots.ts";
import { formatReview, reviewAttributes } from "./adopt.ts";
import { readLock, writeLock } from "./lock.ts";
import { changedSinceChecked, checkKeys, formatOwedChecks, mergeChecked, owedChecks, platformName, recheckedSince, upgradeChecked, type CheckedEntry } from "./checked.ts";
import { foreignChecks, unverified, type AgentVerdicts } from "./verify.ts";
import { buildHead, lastReportPath, writeReport, type BuildReport } from "./report.ts";
import { affectedNodes, formatAffected } from "./affected.ts";
import { smokeOnly, verifyByAgent } from "./agent.ts";
import { BUILD_APPS, formatOwedHarness, owedHarness } from "./harness.ts";
import { mapLimit } from "./compile.ts";

export interface BuildOptions {
  /** Only these nodes (default: all). */
  names?: string[];
  /** Model specs; the first compiles (default: the config's, then the environment's). */
  models?: string[];
  /** Rebuild even if nothing changed, and run every check, changed or not. */
  force?: boolean;
  jobs?: number;
  /** Have a model compare screens with their look (default true). */
  look?: boolean;
  temperature?: number;
  /** Also compile N times per model and compare behaviour. */
  samples?: number;
  /**
   * Report the checks of the nodes that what changed since this git ref affects, say for a pull request. Those whose
   * checks already passed for what they are now are not run again: their last passing results are reported.
   */
  since?: string;
  /** How many times a node an agent found wrong is rebuilt with what it found, and performed again (default 1). */
  repairs?: number;
  log?: (msg: string) => void;
}

export interface BuildResult {
  ok: boolean; text: string; outcomes: CompileOutcome[]; check: CheckReport | null; stopped: boolean;
  /** Everything `ail show checks` renders, as saved for it: what --report writes too. */
  report?: BuildReport;
}

export async function build(p: Project, o: BuildOptions = {}): Promise<BuildResult> {
  const log = o.log ?? (() => {});
  const names = o.names ?? [];
  // The commit this build runs on, before it writes anything of its own.
  const head = buildHead(p);
  const errors = lint(p).filter((d) => d.severity === "error");
  if (errors.length) return { ok: false, text: formatDiagnostics(errors) + "\n\nfix the spec before building", outcomes: [], check: null, stopped: false };
  const jobs = o.jobs ?? 4;
  if (!Number.isInteger(jobs) || jobs < 1) throw new Error(`--jobs must be a whole number of at least 1, got "${jobs}"`);
  // Screenshots still in checks/shots/ move beside the spec first, so anything retaken below replaces them.
  if (relocateShots(p)) log("proof screenshots moved to their place beside each spec file");
  for (const dir of orphanShots(p)) clearShots(dir);
  if (upgradeShots(p)) log("proof screenshots moved into a folder per scenario, each with its README.md");
  // A project's first build is the moment to set up review of what it generates.
  const firstBuild = Object.keys(readLock(p).nodes).length === 0;
  // A lock written by an earlier ail: its builds stand, and their entries take the current hashes.
  const upgraded = upgradeLock(p);
  if (upgraded.length) log(`lock: ${upgraded.length} node(s) built by an earlier ail stand as built; their entries are brought up to date`);
  const specs = resolveModels(o.models ?? [], p.config.models);
  const noModel = modelUnavailable(specs[0]!);
  const provider = noModel ? null : getProvider(specs[0]!);
  const targets = p.ordered.filter((n) => isCompilable(p, n) && (!names.length || names.includes(n.name)));
  const stale = plan(p).filter((e) => (o.force || e.status !== "fresh") && targets.some((t) => t.name === e.node));
  // A target that checks in its own language derives each check as its node is built (CompileOptions.derive).
  const deriveWhileBuilding = !!foreignChecks(p);
  const toDerive = deriveWhileBuilding ? [] : checksToDerive(p, targets);
  const pendingChecks = deriveWhileBuilding ? checksToDerive(p, targets) : [];
  let out: CompileOutcome[] = [];
  const stopped = new Map<string, string>();
  const failed = new Map<string, string>();
  const compileAll = async (feedback?: Map<string, string>) => {
    const only = feedback ? targets.filter((n) => feedback.has(n.name)) : targets;
    return compile(p, only.filter((n) => !stopped.has(n.name) && !failed.has(n.name)).map((n) => n.name), {
      provider: provider!, jobs, force: o.force && !feedback, log, temperature: o.temperature, derive: deriveWhileBuilding, feedback,
    });
  };
  if (!provider && (stale.length || toDerive.length || pendingChecks.length)) {
    // e.g. in CI: report what is out of date instead of failing on every model call
    log(`${new Set([...stale.map((e) => e.node), ...toDerive.map((n) => n.name), ...pendingChecks.map((n) => n.name)]).size} node(s) need building, but there is no model here: ${noModel}. Build where there is one and commit the result.`);
  } else if (provider) {
    await mapLimit(toDerive, jobs, async (n) => {
      log(`${n.name}: deriving checks from its scenarios`);
      try {
        const r = await derive(p, n, provider);
        if (r.stop) stopped.set(n.name, r.stop);
        else log(`${n.name}: wrote ${r.file}; review it, since it now defines "correct"`);
      } catch (e) {
        failed.set(n.name, `deriving its checks failed: ${(e as Error).message}`);
      }
    });
    out = await compileAll();
    for (const [node, q] of stopped) out.push({ node, status: "stopped", attempts: 0, detail: q });
    for (const [node, why] of failed) out.push({ node, status: "failed", attempts: 0, detail: why });
    for (const g of writeGlue(p)) log(`glue: wrote ${g}`);
  }

  // Then the check: spec and build in full; the checks of what changed since they last passed; anything asked for on top.
  const affected = o.since ? affectedNodes(p, o.since) : undefined;
  const keysBefore = checkKeys(p);
  const upgradedChecks = keysBefore ? upgradeChecked(p, keysBefore) : [];
  if (upgradedChecks.length) log(`lock: ${upgradedChecks.length} node(s) checked by an earlier ail stand as checked; their keys are brought up to date`);
  const lockNow = readLock(p);
  const changed = new Set(o.force || !keysBefore ? p.ordered.map((n) => n.name) : changedSinceChecked(keysBefore, lockNow));
  const shown = (affected ? affected.nodes : p.ordered.map((n) => n.name)).filter((n) => !names.length || names.includes(n));
  const scope = shown.filter((n) => changed.has(n));
  // Affected, but checked already for what it is now: its last passing results stand, and are reported.
  const carried: NonNullable<BuildReport["carried"]> = affected ? shown.filter((n) => !changed.has(n) && lockNow.checked?.[n]).map((n) => ({ node: n, ...lockNow.checked![n]! })) : [];
  // Not affected, but checked by an earlier build of this change (a recheck changes only the lock and screenshots,
  // which no node owns): what passed then stands, and the change's report says so.
  if (affected && keysBefore) {
    const inShown = new Set(shown);
    for (const n of recheckedSince(p, affected.since, keysBefore))
      if (!inShown.has(n) && !changed.has(n) && (!names.length || names.includes(n))) carried.push({ node: n, ...lockNow.checked![n]!, earlier: true });
  }

  // The nodes an agent verifies: it performs their scenarios in the app this build made, and a model compares the
  // screens with their look. One it finds wrong is rebuilt with what it found, and performed again.
  const verdicts: AgentVerdicts = new Map();
  const unjudged = new Set<string>();
  const notBuilt = new Set(out.filter((x) => x.status === "failed" || x.status === "stopped" || x.status === "skipped").map((x) => x.node));
  let agentNodes = scope.map((n) => p.nodes.get(n)!).filter((n) => agentVerified(n) && !notBuilt.has(n.name));
  let agentError: string | undefined;
  if (agentNodes.length && notBuilt.size) {
    // The app is one thing: while any node of it isn't built from the current spec, it isn't the app the spec says,
    // and what an agent found in it would prove nothing (or ask about what the build hasn't made yet).
    const why = `not performed: the app isn't built from the current spec yet (${[...notBuilt].join(", ")} ${notBuilt.size === 1 ? "is" : "are"} not built); answer or fix that, then build again`;
    for (const n of agentNodes) verdicts.set(n.name, unverified(why));
  } else if (agentNodes.length && !provider) {
    for (const n of agentNodes) verdicts.set(n.name, unverified(`an agent must perform its scenarios again, since what it tests changed since they last held, and there is no model here: ${noModel}. Build where there is one and commit the screens and the lock`));
  } else if (agentNodes.length) {
    for (let round = 0; agentNodes.length; round++) {
      const run = await verifyByAgent(p, agentNodes, { app: "app", provider: provider!, look: o.look, jobs, log });
      if (run.error) {
        agentError = run.error;
        for (const n of agentNodes) verdicts.set(n.name, unverified(run.error));
        break;
      }
      for (const [node, v] of run.verdicts) verdicts.set(node, v);
      for (const [node, q] of run.stops) out.push({ node, status: "stopped", attempts: 0, detail: q });
      if (o.look === false) for (const n of agentNodes) unjudged.add(n.name);
      // Rebuild what the agent found wrong, if ail builds it, and perform it again.
      const repair = new Map([...run.failures].filter(([node]) => {
        const n = p.nodes.get(node)!;
        return isCompilable(p, n) && !readLock(p).nodes[node]?.adopted;
      }));
      if (round >= (o.repairs ?? 1) || !repair.size) break;
      const rebuilt = await compileAll(repair);
      for (const r of rebuilt) {
        const i = out.findIndex((x) => x.node === r.node);
        if (i >= 0) out[i] = r; else out.push(r);
      }
      for (const g of writeGlue(p)) log(`glue: wrote ${g}`);
      agentNodes = rebuilt.filter((r) => r.status === "compiled").map((r) => p.nodes.get(r.node)!);
    }
    // The spec module shows the screens: written again, now that they are taken.
    for (const g of writeGlue(p)) log(`glue: wrote ${g}`);
  }

  // A harness changed with no node to perform in it: its smoke check runs alone, with no model. One that started for
  // agents above was checked before they did.
  const harnessFailed = new Map<string, string>();
  const smokeOwed = owedHarness(p).filter((h) => (BUILD_APPS as readonly string[]).includes(h.app)).map((h) => h.app);
  if (smokeOwed.length && !agentError) for (const [app, why] of await smokeOnly(p, smokeOwed, log)) harnessFailed.set(app, why);

  const keys = checkKeys(p);
  const report = runCheck(p, names, { scope, agent: verdicts });
  let ok = report.ok && out.every((x) => x.status === "fresh" || x.status === "compiled") && !harnessFailed.size;
  const icon = { fresh: "✓", compiled: "✓", stopped: "?", failed: "✗", skipped: "…" };
  // A `why` changed above nodes it did not rebuild: said once, since their code still does what the spec says.
  const intent = intentChanged(p).filter((n) => !out.some((x) => x.node === n && x.status === "compiled"));
  const sections = [
    out.filter((x) => x.status !== "fresh").map((x) => `${icon[x.status]} ${x.node.padEnd(18)} ${x.status}${x.status === "stopped" || x.status === "skipped" || x.status === "failed" ? `: ${x.detail}` : ""}`).join("\n"),
    intent.length ? `· intent  the \`why\` above ${intent.join(", ")} changed; ${intent.length === 1 ? "it was" : "they were"} not rebuilt, since ${intent.length === 1 ? "its" : "their"} spec still holds. \`ail build <Node> --force\` rebuilds one with its new intent` : "",
    [affected && formatAffected(affected), formatChanged(scope.length, shown.length, !!o.force || !keysBefore), formatCheck(report)].filter(Boolean).join("\n"),
  ];
  if (agentError) sections.push(`✗ app      no agent could perform the scenarios: ${agentError}`);
  for (const [app, why] of harnessFailed) sections.push(`✗ harness  run.${app}: ${why}`);
  if (unjudged.size) sections.push(`! look     not compared with their look (--no-look), so not recorded as passed: ${[...unjudged].join(", ")}`);
  if (o.samples && o.samples > 0) {
    const reports = [];
    for (const n of targets) reports.push(await diverge(p, n, specs.map(getProvider), o.samples, 1, log));
    ok &&= reports.every((r) => r.verdict === "converged");
    sections.push(formatDiverge(reports));
  }
  if (firstBuild) { const tip = formatReview(reviewAttributes(p)); if (tip) sections.push(tip.trimStart()); }
  const isStopped = out.some((x) => x.status === "stopped");
  if (isStopped) sections.push("The spec doesn't decide the questions above. Answer them in the .ail.md files, then build again.");
  // What passed is recorded, so its checks run again only once something they test changes.
  if (keys) recordChecked(p, keys, scope, report, out, unjudged);
  // A build for a change checks what the change affects; what is owed beyond that is said, never left to look green.
  if (keys && affected) {
    const inScope = new Set(shown);
    const beyond = (owedChecks(p, keys) ?? []).filter((o) => !inScope.has(o.node) && (!names.length || names.includes(o.node)));
    const line = formatOwedChecks(beyond, { outside: true });
    if (line) sections.push(line);
  }
  const owed = formatOwed(p);
  if (owed) sections.push(owed);
  const harnessOwed = formatOwedHarness(owedHarness(p).filter((h) => !harnessFailed.has(h.app)));
  if (harnessOwed) sections.push(harnessOwed);
  const text = sections.filter(Boolean).join("\n\n");
  // Saved for `ail show checks`, which puts them in a pull request's description.
  const saved: BuildReport = { ok, check: report, text, affected, carried, ...head };
  writeReport(lastReportPath(p), saved);
  return { ok, text, outcomes: out, check: report, stopped: isStopped, report: saved };
}

/**
 * The scenarios no machine has performed yet, because each needs something the machines that tried lack: they don't
 * fail the build, but they are owed, and a build where they can be performed performs them.
 */
export function formatOwed(p: Project): string {
  const lock = readLock(p);
  const owed = p.ordered.flatMap((n) => (lock.checked?.[n.name]?.elsewhere ?? []).map((e) => ({ node: n.name, ...e, on: lock.checked![n.name]!.on ?? [] })));
  if (!owed.length) return "";
  return [
    `· elsewhere ${owed.length} scenario(s) not performed: no machine that built them could. A build on a platform not yet tried performs them`,
    ...owed.map((o) => `    ${o.node} · ${o.test}: needs ${o.needs}${o.on.length ? ` (tried on ${o.on.map((x) => platformName(x)).join(", ")})` : ""}`),
  ].join("\n");
}

/** One line on how many nodes' checks ran, and how many were unchanged since they last passed. */
function formatChanged(ran: number, of: number, everything: boolean): string {
  if (everything) return `· checks  all ${ran} node(s)${of > ran ? ` of ${of}` : ""}`;
  if (!ran) return `· checks  none ran: nothing changed since they last passed (${of} node(s) checked before)`;
  return `· checks  ${ran} node(s) changed since their checks last passed${of > ran ? `; ${of - ran} unchanged, not run again` : ""}`;
}

/**
 * Record, for each node whose checks ran and passed, the key they passed at and the tests that passed (for a node an
 * agent verifies: its scenarios, performed in the app, with screens that match its look). A node whose checks
 * failed, or whose screens were not compared with its look (`unjudged`), keeps its old entry, so they run again.
 */
export function recordChecked(p: Project, keys: Map<string, string>, ran: string[], report: CheckReport, out: CompileOutcome[], unjudged: Set<string> = new Set()) {
  if (report.verify.typecheck && !report.verify.typecheck.ok) return;
  const failed = new Set(out.filter((x) => x.status === "failed" || x.status === "stopped" || x.status === "skipped").map((x) => x.node));
  const lock = readLock(p);
  const checked = lock.checked ??= {};
  let wrote = false;
  for (const node of ran) {
    const v = report.verify.results.find((r) => r.node === node);
    if (failed.has(node) || unjudged.has(node) || (v && !v.ok)) continue;
    const entry: CheckedEntry = { key: keys.get(node)! };
    const tests = v?.checks.filter((c) => c.kind === "tests").flatMap((c) => c.tests ?? []).map((t) => t.name);
    if (tests?.length) entry.tests = tests;
    const elsewhere = v?.checks.flatMap((c) => c.elsewhere ?? []);
    if (elsewhere?.length) entry.elsewhere = elsewhere;
    checked[node] = mergeChecked(checked[node], entry);
    wrote = true;
  }
  // Nodes no longer in the spec are forgotten.
  for (const node of Object.keys(checked)) if (!p.nodes.has(node)) { delete checked[node]; wrote = true; }
  if (wrote) writeLock(p, lock);
}
