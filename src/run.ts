// Starting the app a project builds (or the existing one it adopts), as
// ail.config.json's `run` says: its services in order, then the app, each
// awaited until ready, then its seed data, created through the app's own
// interface. An agent then performs scenarios in it (agent.ts).
import { spawn } from "node:child_process";
import { resolve } from "node:path";
import type { Project, RunSpec } from "./project.ts";

/**
 * Which app to adopt: the given name, else "legacy", else "app" when only it is in the config. With none, "legacy":
 * a model works out how to start it (launch.ts).
 */
export function runSpecName(p: Project, name?: string): string {
  const run = p.config.run ?? {};
  if (name) return name;
  return run.legacy || !run.app ? "legacy" : "app";
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function isReady(ready: string, cwd: string): Promise<boolean> {
  if (/^https?:\/\//.test(ready)) {
    try { return (await fetch(ready, { signal: AbortSignal.timeout(3000) })).status < 500; } catch { return false; }
  }
  return Bun.spawnSync(["sh", "-c", ready], { cwd, stdout: "ignore", stderr: "ignore" }).exitCode === 0;
}

/** Start one process as `spec` says and wait until it is ready. stop() ends it and everything it started. */
async function startOne(p: Project, what: string, spec: RunSpec, env: Record<string, string>, log: (s: string) => void, readyElse?: () => boolean): Promise<() => void> {
  const cwd = resolve(p.root, spec.cwd ?? ".");
  let child: ReturnType<typeof spawn> | null = null;
  let output = "";
  // Something that answers before the app is started is not the app this build makes (a server left running, another
  // project's): checking it would prove nothing about this one.
  if (spec.start && spec.ready && /^https?:\/\//.test(spec.ready) && await isReady(spec.ready, cwd))
    throw new Error(`something already answers at ${spec.ready} before ${what} is started; stop it, or give ${what} another port`);
  if (spec.start) {
    log(`starting ${what}: ${spec.start}`);
    // Its own process group, so stopping it also stops what it started (a dev server, a simulator bridge).
    child = spawn("sh", ["-c", spec.start], { cwd, detached: true, stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, ...env } });
    const keep = (d: Buffer) => { output = (output + d.toString()).slice(-4000); };
    child.stdout?.on("data", keep);
    child.stderr?.on("data", keep);
  }
  const stop = () => { if (child?.pid) try { process.kill(-child.pid, "SIGTERM"); } catch { /* already gone */ } };
  const tail = () => (output ? `:\n${output.trim().split("\n").slice(-10).join("\n")}` : "");
  const ready = spec.ready ? () => isReady(spec.ready!, cwd) : readyElse ? async () => readyElse() : null;
  if (ready) {
    const until = Date.now() + (spec.timeout ?? 120) * 1000;
    while (!(await ready())) {
      if (child && child.exitCode !== null) { stop(); throw new Error(`${what} exited (${child.exitCode}) before it was ready${tail()}`); }
      if (Date.now() > until) { stop(); throw new Error(`${what} was not ready after ${spec.timeout ?? 120}s (waiting for ${spec.ready ?? "a window"})${tail()}`); }
      await sleep(500);
    }
  }
  return stop;
}

/**
 * Start what the app needs (its services, in order), then the app, wait until
 * each is ready, and create the seed data through the app's own interface.
 * stop() ends them all, the app first. `more.env` is added to every process's
 * env (a desktop app's DISPLAY), and `more.ready` tells that the app is ready
 * when its spec gives no `ready` (a desktop app shows a window).
 */
export async function startApp(p: Project, spec: RunSpec, log: (s: string) => void = () => {}, what = "the app", more: { env?: Record<string, string>; ready?: () => boolean } = {}): Promise<{ stop: () => void }> {
  const stops: (() => void)[] = [];
  const stopAll = () => { for (const s of [...stops].reverse()) s(); };
  // Every service's env reaches the app and the seed (e.g. where the backend listens).
  const env = { ...runEnv(spec), ...(more.env ?? {}) };
  try {
    for (const [name, service] of Object.entries(spec.services ?? {})) stops.push(await startOne(p, `the service ${name}`, service, env, log));
    stops.push(await startOne(p, what, spec, env, log, more.ready));
    if (spec.seed) {
      log(`seeding through the app: ${spec.seed}`);
      const r = Bun.spawnSync(["sh", "-c", spec.seed], { cwd: resolve(p.root, spec.cwd ?? "."), env: { ...process.env, ...env }, stdout: "pipe", stderr: "pipe", timeout: (spec.seedTimeout ?? 120) * 1000 });
      if (r.exitCode !== 0) throw new Error(`seeding the app failed (${r.exitCode ?? "timed out"}):\n${(r.stdout.toString() + r.stderr.toString()).trim().split("\n").slice(-10).join("\n")}`);
    }
  } catch (e) {
    stopAll();
    throw e;
  }
  return { stop: stopAll };
}

/** The env the app's processes get: every service's, then the app's own. */
export const runEnv = (spec: RunSpec): Record<string, string> =>
  ({ ...Object.assign({}, ...Object.values(spec.services ?? {}).map((s) => s.env ?? {})), ...(spec.env ?? {}) });

