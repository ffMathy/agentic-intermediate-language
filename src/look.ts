// The look check: a model compares the screen each of a node's scenarios
// ended on, when an agent performed it in the app, with the node's `look` and
// `copy`. The agent proves behaviour; this catches what it can't, such as a
// wrong color, order or spacing. A node whose screens don't match has not
// passed, so it is verified again next build.
import { readFileSync } from "node:fs";
import { specText, type AilNode } from "./parse.ts";
import { ancestors, type Project } from "./project.ts";
import type { Provider } from "./providers/index.ts";
import type { Shot } from "./shots.ts";
import { loadPrompt } from "./verify.ts";

export interface LookResult { node: string; ok: boolean; problems: string[]; shots: Shot[]; skipped?: string }

/** At most this many screens go to the model in one call. */
export const MAX_SCREENS = 12;

export const hasLook = (n: AilNode) => n.sections.some((s) => s.key === "look");

/** The text the model judges the screens against: the node, its why, and the token values. */
export function lookTask(p: Project, n: AilNode, shots: Shot[]): string {
  const chain = ancestors(p, n.name).map((a) => `- ${a.name}: ${a.why?.text ?? ""}`).join("\n");
  const tokens = Object.entries(p.tokens).map(([k, v]) => (v ? `${k}=${v}` : k)).join("  ");
  return [
    `## Node ${n.name}`,
    ...(chain ? ["Why it exists, from the top:", chain, ""] : []),
    "```ail", specText(n), "```",
    ...(tokens ? ["", "## Design tokens", tokens, `In the page they are CSS variables: token a.b.c → var(--a-b-c).`] : []),
    "",
    "## Screenshots",
    `${shots.length} screenshot(s) are attached above, in this order: ${shots.map((s) => `"${s.test}"`).join(", ")}.`,
    "They show the running app, as an agent saw it in a browser at the end of each scenario. This node may be only part of each screen: judge that part, and ignore everything around it that belongs to its parents or to other nodes (navigation, frames, other sections).",
    "Do they match the spec?",
  ].join("\n");
}

/** Parse "MATCHES" or "MISMATCH" followed by "- " lines. Anything else counts as a mismatch, quoted. */
export function parseVerdict(reply: string): { ok: boolean; problems: string[] } {
  // The verdict is the last line that is exactly MATCHES or MISMATCH; a model
  // may think aloud before it.
  const lines = reply.trim().split("\n");
  const at = lines.map((l) => l.trim()).findLastIndex((l) => l === "MATCHES" || l === "MISMATCH");
  if (at >= 0 && lines[at]!.trim() === "MATCHES") return { ok: true, problems: [] };
  const problems = at >= 0 ? lines.slice(at + 1).filter((l) => /^\s*[-*]\s+/.test(l)).map((l) => l.replace(/^\s*[-*]\s+/, "").trim()) : [];
  if (at >= 0 && problems.length) return { ok: false, problems };
  return { ok: false, problems: [`the judge's reply was not understood: ${reply.trim().slice(0, 300)}`] };
}

/** Ask the model whether screenshots (from any platform) match a node's look. */
export async function judgeShots(p: Project, n: AilNode, shots: Shot[], provider: Provider, log: (s: string) => void = () => {}): Promise<LookResult> {
  const judged = shots.slice(0, MAX_SCREENS);
  if (judged.length < shots.length) log(`${n.name}: judging the first ${MAX_SCREENS} of ${shots.length} screens`);
  const reply = await provider.complete({
    system: loadPrompt("judge-look"),
    prompt: lookTask(p, n, judged),
    images: judged.map((s, i) => ({ label: `Screenshot ${i + 1}: "${s.test}"`, mediaType: "image/png", data: readFileSync(s.file).toString("base64") })),
    meta: { node: n.name, purpose: "look" },
  });
  return { node: n.name, ...parseVerdict(reply), shots };
}
