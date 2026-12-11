// How a proof's screenshots are captioned and sized wherever they are shown: a scenario's README.md, a pull
// request's description, the site.
import { readFileSync } from "node:fs";

/**
 * What each step's screen shows, as what happened before it: a step's screen is taken just before the agent's next
 * action, so it shows the app after the action before it (the first, the app as the scenario started).
 */
export function afterCaptions(steps: { action: string; watched?: boolean }[]): string[] {
  let prev: string | null = null;
  return steps.map((t) => {
    if (t.watched) return `👁 watched, ${t.action}`;
    const caption = prev ? `after: ${prev}` : "at the start";
    prev = t.action;
    return caption;
  });
}

/** The last action the agent took: the final screen shows the app after it. */
export const lastAction = (steps: { action: string; watched?: boolean }[]) => steps.filter((t) => !t.watched).at(-1)?.action ?? null;

/** How wide a screenshot is shown in a README.md: half its own width, so it reads well (512 for a 1024 screen). */
export function shownWidth(file: string): number {
  try {
    const head = readFileSync(file).subarray(16, 20);
    const w = head.readUInt32BE(0);
    if (w > 0 && w < 20000) return Math.round(w / 2);
  } catch {}
  return 512;
}
