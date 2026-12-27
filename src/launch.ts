// Starting the app an agent performs scenarios in, on whatever platform it
// runs: a web app opens in a browser at its URL, and anything else with no
// URL is a desktop app, started on an X display (desktop.ts). When the
// config's `run` doesn't say how to start it, a model works it out from the
// project (its files, its README, its scripts), ail tries what it answers and
// tells it what went wrong until it works, and saves it to ail.config.json.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Project, RunSpec } from "./project.ts";
import type { Provider } from "./providers/index.ts";
import { runEnv, startApp } from "./run.ts";
import { ensureDisplay, freeDisplay, windowList, desktopMissing } from "./desktop.ts";
import { loadPrompt } from "./verify.ts";

/** At most this many answers a model gives before ail gives up starting the app. */
export const MAX_TRIES = 3;

/** Where the app answers, for a browser: `url`, else `ready` when it is a URL, else AIL_APP_URL in its env. */
export function appUrl(spec: RunSpec): string | null {
  if (spec.url) return spec.url;
  if (spec.ready && /^https?:\/\//.test(spec.ready)) return spec.ready;
  return spec.env?.AIL_APP_URL ?? null;
}

/** Whether a run spec says enough to start the app, or reach it already running: a start command or a URL. */
export const runnable = (spec: RunSpec | undefined): spec is RunSpec => !!spec && (!!spec.start || !!appUrl(spec));

/** The X display a desktop app's spec names: `display`, else DISPLAY in its env. */
export const displayOf = (spec: RunSpec): string | undefined => spec.display ?? spec.env?.DISPLAY;

/** A running app, ready for an agent: in a browser at `url`, or on `display`. */
export interface Launched {
  spec: RunSpec; url?: string; display?: string; stop: () => void; found?: boolean;
  /** The env the app was started with (its services', its own, and a desktop app's DISPLAY): what its smoke check and clock commands get. */
  env: Record<string, string>;
}

/**
 * Start `spec` and wait until it is ready. With no URL it is a desktop app: it runs on its display (a virtual one ail
 * starts, unless one runs there), with DISPLAY and AIL_DISPLAY set, and is ready once it shows a window when its spec
 * gives no `ready`.
 */
export async function launch(p: Project, spec: RunSpec, log: (s: string) => void = () => {}, what = "the app"): Promise<Launched> {
  const url = appUrl(spec);
  if (url) return { spec, url, env: { ...runEnv(spec), AIL_APP_URL: url }, stop: (await startApp(p, spec, log, what)).stop };
  const missing = desktopMissing();
  if (missing) throw new Error(`${what} has no URL, so it is a desktop app: ${missing}`);
  const display = displayOf(spec) ?? freeDisplay();
  const x = await ensureDisplay(display, log);
  try {
    const app = await startApp(p, spec, log, what, {
      env: { DISPLAY: display, AIL_DISPLAY: display },
      ready: () => windowList(display) !== "(no window is open)",
    });
    return { spec, display, env: { ...runEnv(spec), DISPLAY: display, AIL_DISPLAY: display }, stop: () => { app.stop(); x.stop(); } };
  } catch (e) {
    x.stop();
    throw e;
  }
}

const head = (file: string, lines: number) => {
  try { return readFileSync(file, "utf8").split("\n").slice(0, lines).join("\n"); } catch { return null; }
};

/** What a model reads to work out how to start the project's app. */
export function projectFacts(p: Project, name: string): string {
  const files = Bun.spawnSync(["git", "ls-files"], { cwd: p.root, stdout: "pipe", stderr: "ignore" }).stdout.toString().split("\n").filter(Boolean);
  // The project's shape: every file two folders deep, and the build, package and script files anywhere.
  const build = /(^|\/)(package\.json|Makefile|justfile|Taskfile\.ya?ml|Cargo\.toml|go\.mod|pyproject\.toml|requirements\.txt|[^/]+\.(sln|csproj|fsproj)|global\.json|build\.gradle(\.kts)?|pom\.xml|CMakeLists\.txt|meson\.build|Dockerfile|(docker-)?compose\.ya?ml|Procfile|deno\.json|vite\.config\.[jt]s|next\.config\.[jt]s|tauri\.conf\.json|pubspec\.yaml)$/;
  const scripts = /^(scripts?|bin|tools)\/[^/]+\.(sh|ps1|py|js|ts)$/;
  const shown = files.filter((f) => f.split("/").length <= 2 || build.test(f) || scripts.test(f)).slice(0, 400);
  const out = [`## The project`, `Platform: ${process.platform} (${process.arch}). The app to start is run.${name}.`];
  const tools = ["node", "npm", "pnpm", "yarn", "bun", "deno", "python3", "pip", "dotnet", "cargo", "go", "java", "mvn", "gradle", "make", "docker", "Xvfb", "xdotool"]
    .map((t) => `${t}${Bun.which(t) ? "" : " (not installed)"}`);
  if (!Bun.which("dotnet") && existsSync(join(process.env.HOME ?? "", ".dotnet", "dotnet"))) tools.push("dotnet at ~/.dotnet/dotnet (not on PATH)");
  out.push(`Tools: ${tools.join(", ")}.`);
  const known = Object.entries(p.config.run ?? {}).filter(([k]) => k !== name);
  if (known.length) out.push("", "How ail.config.json starts its other apps:", "```json", JSON.stringify(Object.fromEntries(known), null, 2), "```");
  out.push("", `## Files (${shown.length} of ${files.length})`, "```", shown.join("\n"), "```");
  const readme = files.find((f) => /^readme(\.md|\.txt)?$/i.test(f));
  const docs = [readme, ...files.filter((f) => build.test(f) && f.split("/").length <= 3).slice(0, 8), ...files.filter((f) => scripts.test(f) && /run|start|serve|dev/i.test(f)).slice(0, 4)];
  for (const f of docs.filter((x): x is string => !!x)) {
    const text = head(join(p.root, f), f === readme ? 120 : 60);
    if (text) out.push("", `## ${f}`, "```", text, "```");
  }
  return out.join("\n");
}

/** The JSON object an answer ends with. */
export function parseAnswer(reply: string): (RunSpec & { cannot?: string }) | null {
  const end = reply.lastIndexOf("}");
  for (let i = reply.lastIndexOf("{", end); end >= 0 && i >= 0; i = reply.lastIndexOf("{", i - 1)) {
    try {
      const a = JSON.parse(reply.slice(i, end + 1));
      if (a && typeof a === "object" && !Array.isArray(a) && (typeof a.start === "string" || typeof a.cannot === "string" || typeof a.url === "string")) return a;
    } catch { /* an earlier brace may start it */ }
    if (i === 0) break;
  }
  return null;
}

/** Save `spec` as run[name] in ail.config.json, and in the loaded config. */
export function saveRun(p: Project, name: string, spec: RunSpec): void {
  const file = join(p.root, "ail.config.json");
  const raw = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
  raw.run = { ...(raw.run ?? {}), [name]: spec };
  writeFileSync(file, JSON.stringify(raw, null, 2) + "\n");
  p.config.run = { ...(p.config.run ?? {}), [name]: spec };
}

/**
 * Start the app run[name] says. When it says nothing that starts one, a model works it out from the project: ail
 * tries each answer, tells the model what went wrong, and saves the first that starts (`found`).
 */
export async function launchApp(p: Project, name: string, opts: { provider?: Provider; log?: (s: string) => void; what?: string }): Promise<Launched> {
  const log = opts.log ?? (() => {});
  const what = opts.what ?? "the app";
  const given = p.config.run?.[name];
  if (runnable(given)) return launch(p, given, log, what);
  if (!opts.provider) throw new Error(`ail.config.json has no run.${name} saying how to start ${what}, and no model to work it out: add it (its start command, and its URL for a web app)`);
  log(`ail.config.json doesn't say how to start ${what}: a model works it out from the project`);
  const facts = projectFacts(p, name);
  const tried: string[] = [];
  for (let t = 1; t <= MAX_TRIES; t++) {
    const reply = await opts.provider.complete({
      system: loadPrompt("start-app"),
      prompt: [facts, ...(tried.length ? ["", "## What you tried", ...tried] : []), "", "Answer with how to start the app, as one JSON object on the last line."].join("\n"),
      meta: { node: name, purpose: "start-app" },
    });
    const a = parseAnswer(reply);
    if (!a) { tried.push(`${t}. (your answer had no JSON object on its last line)`); continue; }
    if (a.cannot) throw new Error(`${what} can't be started here, says the model that read the project: ${a.cannot}. Add run.${name} to ail.config.json`);
    const { cannot: _, ...answer } = a;
    // A web app is ready once its URL answers, unless the answer says otherwise.
    const spec: RunSpec = { ...answer, ...(answer.url && !answer.ready ? { ready: answer.url } : {}) };
    log(`try ${t}: ${spec.start ?? spec.url}`);
    try {
      const app = await launch(p, { ...(given ?? {}), ...spec }, log, what);
      saveRun(p, name, app.spec);
      log(`${what} started; saved as run.${name} in ail.config.json`);
      return { ...app, found: true };
    } catch (e) {
      tried.push(`${t}. ${JSON.stringify(spec)}\n   failed: ${(e as Error).message.slice(0, 1500)}`);
    }
  }
  throw new Error(`a model could not work out how to start ${what} in ${MAX_TRIES} tries; add run.${name} to ail.config.json. What it tried:\n${tried.join("\n")}`);
}
