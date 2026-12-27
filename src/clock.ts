// Time in a scenario. Two steps are ail's own, not an agent's: `Given the time
// is 02:46` sets the app's clock before the agent starts, and `When 1 h passes`
// lets that much time pass at once. ail carries them out with the run spec's
// `clock` commands (project.ts), so no agent waits in real time and every run
// of a scenario starts at the same time of day. An app without a clock has
// neither: its agent waits in real time, at most a few seconds at a time, and
// lint says so for a scenario that needs more.
import { resolve } from "node:path";
import type { Project, RunSpec } from "./project.ts";

/** A time a scenario sets: a clock time, and a date when it gives one. */
export interface ClockTime { date?: string; clock: string }

/** A step of a scenario that ail carries out itself. */
export type ClockStep = { set: ClockTime; text: string } | { pass: number; text: string };

const UNITS: Record<string, number> = {
  ms: 1, millisecond: 1, milliseconds: 1,
  s: 1000, sec: 1000, secs: 1000, second: 1000, seconds: 1000,
  min: 60_000, mins: 60_000, minute: 60_000, minutes: 60_000,
  h: 3_600_000, hr: 3_600_000, hrs: 3_600_000, hour: 3_600_000, hours: 3_600_000,
  d: 86_400_000, day: 86_400_000, days: 86_400_000,
};
const WORDS: Record<string, number> = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, fifteen: 15, twenty: 20, thirty: 30, half: 0.5 };

/** A duration in AIL's notation or in words ("5 min", "1 h 30 min", "2 hours and 5 minutes", "an hour"), in ms. */
export function parseDuration(text: string): number | null {
  const parts = text.trim().toLowerCase().replace(/,/g, " ").split(/\s+(?:and\s+)?/).filter(Boolean);
  let total = 0, i = 0, any = false;
  while (i < parts.length) {
    const m = /^(\d+(?:\.\d+)?)([a-z]+)?$/.exec(parts[i]!);
    let n: number | undefined, unit: string | undefined;
    if (m) { n = Number(m[1]); unit = m[2]; }
    else if (parts[i]! in WORDS) n = WORDS[parts[i]!];
    else return null;
    if (!unit) { unit = parts[++i]; if (unit === "an" || unit === "a") unit = parts[++i]; }
    if (!unit || !(unit in UNITS)) return null;
    total += n! * UNITS[unit]!; any = true; i++;
  }
  return any ? Math.round(total) : null;
}

/** A time a scenario names: "2026-11-20 02:46", "02:46", "14:32", "2:46 AM". */
export function parseTime(text: string): ClockTime | null {
  const m = /^(?:(\d{4}-\d{2}-\d{2})[ T])?(\d{1,2}):(\d{2})(?::\d{2})?\s*([ap]\.?m\.?)?$/i.exec(text.trim().replace(/[.;]$/, ""));
  if (!m) return null;
  let h = Number(m[2]);
  const min = Number(m[3]);
  const half = m[4]?.toLowerCase().replace(/\./g, "");
  if (half) { if (h < 1 || h > 12) return null; h = (h % 12) + (half === "pm" ? 12 : 0); }
  if (h > 23 || min > 59) return null;
  return { ...(m[1] ? { date: m[1] } : {}), clock: `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}` };
}

/** One line of a scenario as a step ail carries out: "Given the time is 02:46", "When 1 h passes", "And 5 minutes pass". */
export function clockStep(line: string): ClockStep | null {
  const text = line.trim();
  const body = text.replace(/^(Given|When|Then|And|But)\s+/i, "");
  const set = /^(?:it is|the time is|the clock (?:is|reads|shows))\s+(.+)$/i.exec(body);
  if (set) { const t = parseTime(set[1]!); return t ? { set: t, text } : null; }
  const pass = /^(.+?)\s+(?:pass|passes|go by|goes by|elapse|elapses)$/i.exec(body.replace(/[.;]$/, ""));
  if (pass) { const ms = parseDuration(pass[1]!.replace(/^(?:another|then)\s+/i, "")); return ms !== null && ms > 0 ? { pass: ms, text } : null; }
  return null;
}

/** A scenario's clock steps, in order. */
export const clockSteps = (lines: string[]): ClockStep[] => lines.map(clockStep).filter((s): s is ClockStep => !!s);

const pad = (n: number) => String(n).padStart(2, "0");
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };

/** A clock command with its placeholders filled in. */
export function fillClock(command: string, vars: Record<string, string | number>): string {
  return command.replace(/\{(\w+)\}/g, (all, k) => (k in vars ? String(vars[k]) : all));
}

/** The values a clock command is given: for `set`, the time; for `pass`, how long. */
export const setVars = (t: ClockTime) => { const date = t.date ?? today(); return { date, clock: t.clock, time: `${date} ${t.clock}` }; };
export const passVars = (ms: number) => ({ ms, seconds: Math.ceil(ms / 1000), minutes: Math.ceil(ms / 60_000) });

/** Run one of a run spec's clock commands. Its failure is the scenario's: the agent can't set it up any other way. */
export function runClock(p: Project, spec: RunSpec, env: Record<string, string>, command: string): { ok: boolean; output: string } {
  const r = Bun.spawnSync(["sh", "-c", command], { cwd: resolve(p.root, spec.cwd ?? "."), env: { ...process.env, ...env }, stdout: "pipe", stderr: "pipe", timeout: 120_000 });
  return { ok: r.exitCode === 0, output: (r.stdout.toString() + r.stderr.toString()).trim().split("\n").slice(-10).join("\n") };
}

/** A duration as a person says it: "1 h 30 min", "45 s". */
export function formatDuration(ms: number): string {
  const parts: string[] = [];
  let left = ms;
  for (const [unit, size] of [["d", 86_400_000], ["h", 3_600_000], ["min", 60_000], ["s", 1000]] as const) {
    const n = Math.floor(left / size);
    if (n) { parts.push(`${n} ${unit}`); left -= n * size; }
  }
  if (left || !parts.length) parts.push(`${left} ms`);
  return parts.join(" ");
}
