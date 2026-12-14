// `ail show pr <number>`: write the map and the checks into a pull request's description, between their markers.
//
// The agent used to paste both by hand, after every push: two commands, a read, an edit and a write, each a chance
// to shorten a section or leave a placeholder. This does it in one step, exactly as `ail show map` and `ail show
// checks` return them, with the shortest form of the checks when the description would be too long, and reads the
// description back to see both sections are there.
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { mapSection } from "./map.ts";
import type { Project } from "./project.ts";
import { prSection, projectKey, type SectionKind } from "./report.ts";

/** GitHub refuses a pull request's body longer than this. */
export const MAX_BODY = 65_536;

/** What a run of `gh` printed, or why it failed. */
export type Gh = (args: string[], input?: string) => { ok: boolean; out: string };

const gh: Gh = (args) => {
  const r = Bun.spawnSync(["gh", ...args], { stdout: "pipe", stderr: "pipe" });
  return { ok: r.exitCode === 0, out: (r.exitCode === 0 ? r.stdout : r.stderr).toString() };
};

/** The GitHub owner/repo of the project's origin, or null. */
export function originRepo(p: Project): string | null {
  const r = Bun.spawnSync(["git", "remote", "get-url", "origin"], { cwd: p.root, stdout: "pipe", stderr: "pipe" });
  const m = /github\.com[:/]([^/]+)\/(.+?)(?:\.git)?\/?$/.exec(r.stdout.toString().trim().replace(/^https?:\/\/[^@/]*@/, "https://"));
  return m ? `${m[1]}/${m[2]}` : null;
}

/** The block between a section's markers in `text`, markers included, or null. */
function block(text: string, project: string, kind: SectionKind): string | null {
  const s = `<!-- ail-${kind}:${project} -->`, e = `<!-- /ail-${kind}:${project} -->`;
  const i = text.indexOf(s), j = text.indexOf(e, i);
  return i >= 0 && j >= 0 ? text.slice(i, j + e.length) : null;
}

/** `body` with each section's block put in place of its old one, or added at the end, the map first. */
export function placeSections(body: string, project: string, sections: { map: string; checks: string }): string {
  let out = body;
  for (const kind of ["map", "checks"] as const) {
    const now = block(sections[kind], project, kind);
    if (!now) continue;
    const old = block(out, project, kind);
    if (old) out = out.replace(old, now);
    else if (kind === "map" && block(out, project, "checks")) out = out.replace(block(out, project, "checks")!, `${now}\n\n${block(out, project, "checks")}`);
    else out = `${out.trimEnd()}${out.trim() ? "\n\n" : ""}${now}\n`;
  }
  return out;
}

/** The lines of a section that say something is off (`! …`): never put in a description. */
const problems = (section: string) => section.split("\n").filter((l) => l.startsWith("! "));

/**
 * Write the map (of what changed since `since`) and the last build's checks into pull request `number`'s description.
 * Refuses, writing nothing, while either says something is off (not pushed, screenshots not committed): those must
 * be fixed first, or the description links to nothing.
 */
export function writePullRequest(p: Project, number: number, since: string, run: Gh = gh): string {
  const repo = originRepo(p);
  if (!repo) throw new Error("origin is not on GitHub, so there is no pull request to write");
  const key = projectKey(p);
  const map = mapSection(p, since);
  let checks = prSection(p);
  const off = [...problems(map), ...problems(checks)];
  if (off.length) throw new Error(`not written, since the sections say something is off; fix it and run this again:\n${off.join("\n")}`);
  const got = run(["api", `repos/${repo}/pulls/${number}`, "--jq", ".body // \"\""]);
  if (!got.ok) throw new Error(`could not read pull request #${number}: ${got.out.trim()}`);
  const before = got.out.replace(/\n$/, "");
  let body = placeSections(before, key, { map, checks });
  let short = false;
  if (body.length > MAX_BODY) {
    checks = prSection(p, { links: true });
    body = placeSections(before, key, { map, checks });
    short = true;
  }
  if (body.length > MAX_BODY) throw new Error(`the description would be ${body.length} characters, more than GitHub takes (${MAX_BODY}) even with each scenario as a link: put the map in a comment of its own`);
  const dir = mkdtempSync(join(tmpdir(), "ail-pr-"));
  try {
    const file = join(dir, "body.md");
    writeFileSync(file, body);
    const put = run(["api", "-X", "PATCH", `repos/${repo}/pulls/${number}`, "-F", `body=@${file}`, "--jq", ".body"]);
    if (!put.ok) throw new Error(`could not write pull request #${number}: ${put.out.trim()}`);
    const after = put.out;
    const missing = (["map", "checks"] as const).filter((k) => block(map + checks, key, k) && !after.includes(block(k === "map" ? map : checks, key, k)!));
    if (missing.length) throw new Error(`pull request #${number} was written, but its ${missing.join(" and ")} did not come back whole: read it and write it again`);
  } finally { rmSync(dir, { recursive: true, force: true }); }
  const images = (checks.match(/<img /g) ?? []).length;
  return `✓ wrote the map and the checks into ${repo}#${number}${short ? " (each scenario as a link to its README.md, since every screen would make it too long)" : ""}: ${images} screen(s)\n`;
}
