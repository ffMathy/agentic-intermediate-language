// Performing scenarios in a desktop app: one with windows and no URL. The app
// shows them on an X display (a virtual one, Xvfb, unless one already runs
// there), and an agent works it the way a person does: it sees the whole
// screen and the list of windows open, and answers with one action at a time,
// which ail carries out with xdotool, at the pixel the agent names. The
// screens are taken with ImageMagick's `import`.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import type { Action } from "./perform.ts";

/** The size of a virtual screen ail starts: the screens are saved at it, as a browser's are at its viewport. */
export const SCREEN = { width: 1024, height: 768 };

/** The tools a desktop needs, each with what it is for and where it comes from. */
export const DESKTOP_TOOLS = [
  { bin: "xdotool", why: "to click and type", pkg: "xdotool" },
  { bin: "import", why: "to take screenshots", pkg: "imagemagick" },
  { bin: "xdpyinfo", why: "to tell that a display runs", pkg: "x11-utils" },
];

/** What is missing to perform on a desktop here, as one sentence, or null when nothing is. */
export function desktopMissing(which: (b: string) => string | null = Bun.which): string | null {
  const missing = DESKTOP_TOOLS.filter((t) => !which(t.bin));
  if (!missing.length) return null;
  return `an agent performs a desktop app's scenarios with ${missing.map((t) => `${t.bin} (${t.why})`).join(", ")}, which ${missing.length > 1 ? "are" : "is"} not installed: install ${missing.map((t) => t.pkg).join(", ")}`;
}

/** Whether an X server answers on `display`. */
export function displayUp(display: string): boolean {
  return Bun.spawnSync(["xdpyinfo", "-display", display], { stdout: "ignore", stderr: "ignore" }).exitCode === 0;
}

/** A display number nothing uses yet, from :90 up. */
export function freeDisplay(): string {
  for (let n = 90; n < 200; n++) if (!existsSync(`/tmp/.X11-unix/X${n}`) && !existsSync(`/tmp/.X${n}-lock`)) return `:${n}`;
  throw new Error("no free X display between :90 and :199");
}

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/**
 * Make sure an X server answers on `display`: when none does, start a virtual one (Xvfb) at SCREEN's size. stop()
 * ends the one this started, and leaves one that was already running alone.
 */
export async function ensureDisplay(display: string, log: (s: string) => void = () => {}): Promise<{ stop: () => void }> {
  if (displayUp(display)) return { stop: () => {} };
  if (!Bun.which("Xvfb")) throw new Error(`no X server answers on ${display}, and Xvfb (package xvfb) is not installed to start one`);
  log(`starting a virtual display on ${display} (Xvfb, ${SCREEN.width} × ${SCREEN.height})`);
  const x = spawn("Xvfb", [display, "-screen", "0", `${SCREEN.width}x${SCREEN.height}x24`, "-nolisten", "tcp"], { detached: true, stdio: "ignore" });
  const stop = () => { if (x.pid) try { process.kill(-x.pid, "SIGTERM"); } catch { /* already gone */ } };
  for (let i = 0; i < 50 && !displayUp(display); i++) {
    if (x.exitCode !== null) throw new Error(`Xvfb could not start on ${display} (exit ${x.exitCode})`);
    await sleep(100);
  }
  if (!displayUp(display)) { stop(); throw new Error(`Xvfb did not answer on ${display} after 5 s`); }
  return { stop };
}

/** Key names as a browser (and the agent) writes them, as xdotool knows them. */
const KEYS: Record<string, string> = {
  enter: "Return", return: "Return", escape: "Escape", esc: "Escape", tab: "Tab", space: "space", " ": "space",
  backspace: "BackSpace", delete: "Delete", del: "Delete", insert: "Insert", home: "Home", end: "End",
  pageup: "Prior", pagedown: "Next", arrowup: "Up", arrowdown: "Down", arrowleft: "Left", arrowright: "Right",
  up: "Up", down: "Down", left: "Left", right: "Right",
  control: "ctrl", ctrl: "ctrl", alt: "alt", option: "alt", shift: "shift", meta: "super", cmd: "super", command: "super", super: "super", win: "super",
};

/** A key or chord ("Enter", "Control+Alt+Space", "ctrl+f") as xdotool's key syntax ("Return", "ctrl+alt+space"). */
export function xdoKey(key: string): string {
  return key.split("+").map((k) => k.trim()).filter(Boolean).map((k) => KEYS[k.toLowerCase()] ?? (/^f\d{1,2}$/i.test(k) ? k.toUpperCase() : k.length === 1 ? k.toLowerCase() : k)).join("+");
}

const px = (v: unknown, max: number): string => {
  const n = Math.round(Number(v));
  if (!Number.isFinite(n)) throw new Error("give the point as x and y, in pixels of the screenshot");
  return String(Math.min(Math.max(n, 0), max - 1));
};

/**
 * The xdotool commands that carry out one action on the desktop, as argument lists (each run as `xdotool …`). Points
 * are pixels of the screenshot the agent saw, from its top left. Errors say what the action lacks.
 */
export function xdoCommands(a: Action, screen = SCREEN): string[][] {
  const at = () => ["mousemove", "--sync", px(a.x, screen.width), px(a.y, screen.height)];
  const hasPoint = a.x !== undefined && a.y !== undefined;
  switch (a.do) {
    case "click": {
      if (!hasPoint) throw new Error("a click on the desktop needs x and y: the point to click, in pixels of the screenshot");
      const button = a.button === "right" ? "3" : a.button === "middle" ? "2" : "1";
      return [[...at(), "click", "--repeat", a.double ? "2" : "1", button]];
    }
    case "fill":
    case "type": {
      const typing = ["type", "--delay", "25", "--", a.value ?? ""];
      // With a point, click there first (the field to type into); else type where the focus is.
      return hasPoint ? [[...at(), "click", "1"], ["key", "ctrl+a"], typing] : [typing];
    }
    case "press": {
      const key = xdoKey(a.key ?? "Enter");
      return hasPoint ? [[...at(), "click", "1"], ["key", key]] : [["key", key]];
    }
    case "hover":
      if (!hasPoint) throw new Error("hover on the desktop needs x and y");
      return [at()];
    case "scroll": {
      const dy = Math.round(a.dy ?? 3);
      const clicks = String(Math.min(Math.max(Math.abs(dy), 1), 20));
      return [[...(hasPoint ? at() : []), "click", "--repeat", clicks, dy < 0 ? "4" : "5"]];
    }
    case "drag": {
      if (!hasPoint || a.toX === undefined || a.toY === undefined) throw new Error("a drag needs x and y (from) and toX and toY (to)");
      return [[...at(), "mousedown", "1", "mousemove", "--sync", px(a.toX, screen.width), px(a.toY, screen.height), "mouseup", "1"]];
    }
    default:
      throw new Error(`"${a.do}" is not an action on the desktop: use click, type, press, scroll, drag, hover, wait, done or stop`);
  }
}

/** Run xdotool on `display`; its error, if any, is the agent's to read. */
function xdotool(display: string, args: string[]): void {
  const r = Bun.spawnSync(["xdotool", ...args], { env: { ...process.env, DISPLAY: display }, stdout: "pipe", stderr: "pipe", timeout: 15000 });
  if (r.exitCode !== 0) throw new Error((r.stderr.toString() || r.stdout.toString() || `xdotool exited ${r.exitCode}`).trim().split("\n")[0]!);
}

/** The whole screen of `display`, as a PNG. */
export function screenshot(display: string): Buffer {
  const r = Bun.spawnSync(["import", "-display", display, "-window", "root", "png:-"], { stdout: "pipe", stderr: "pipe", timeout: 15000 });
  if (r.exitCode !== 0 || !r.stdout.length) throw new Error(`no screenshot of ${display}: ${r.stderr.toString().trim().split("\n")[0] ?? `import exited ${r.exitCode}`}`);
  return Buffer.from(r.stdout);
}

/** The visible windows of `display`, as the agent reads them: name, position and size, the focused one marked. */
export function windowList(display: string): string {
  const env = { ...process.env, DISPLAY: display };
  const run = (args: string[]) => Bun.spawnSync(["xdotool", ...args], { env, stdout: "pipe", stderr: "ignore", timeout: 5000 }).stdout.toString().trim();
  const focused = run(["getwindowfocus"]);
  const ids = run(["search", "--onlyvisible", "--name", ""]).split("\n").filter(Boolean).slice(0, 40);
  const lines: string[] = [];
  for (const id of ids) {
    const geo = Object.fromEntries(run(["getwindowgeometry", "--shell", id]).split("\n").map((l) => l.split("=") as [string, string]));
    const w = Number(geo.WIDTH), h = Number(geo.HEIGHT);
    if (!(w > 1 && h > 1)) continue;
    const name = run(["getwindowname", id]);
    lines.push(`- ${name ? `“${name}”` : "(a window with no title)"} at ${geo.X},${geo.Y}, ${w} × ${h}${id === focused ? " (focused)" : ""}`);
  }
  return lines.length ? lines.join("\n") : "(no window is open)";
}

/** Carry out one action on `display`. Errors (an action that lacks its point, a failed xdotool) are the agent's to read. */
export async function actOnDesktop(display: string, a: Action, screen = SCREEN): Promise<string> {
  if (a.do === "wait") { await sleep(Math.min(Math.max(a.ms ?? 1000, 0), 15000)); return "done"; }
  for (const args of xdoCommands(a, screen)) xdotool(display, args);
  return "done";
}

/** The size of `display`'s screen, as xdotool reports it (SCREEN when it can't tell). */
export function screenSize(display: string): { width: number; height: number } {
  const out = Bun.spawnSync(["xdotool", "getdisplaygeometry"], { env: { ...process.env, DISPLAY: display }, stdout: "pipe", stderr: "ignore" }).stdout.toString().trim();
  const [w, h] = out.split(/\s+/).map(Number);
  return w && h ? { width: w, height: h } : SCREEN;
}

/** The desktop as an agent performs on it: the whole screen of `display`, and the windows open there. */
export function desktopSurface(display: string): import("./perform.ts").Surface {
  const size = screenSize(display);
  let last = "";
  return {
    where: () => `display ${display}`,
    shot: async () => screenshot(display),
    // A moment for what the app draws after an action, then until two screens in a row are the same (at most 3 s).
    settle: async () => {
      await sleep(250);
      for (let i = 0; i < 6; i++) {
        const now = Bun.hash(screenshot(display)).toString();
        if (now === last) return;
        last = now;
        await sleep(500);
      }
    },
    read: async () => windowList(display),
    act: (a) => actOnDesktop(display, a, size),
    wait: (ms) => sleep(ms),
    close: async () => {},
    desktop: { display, ...size },
  };
}
