// Used by scripts/review.sh: keep this project's sections in a pull request's
// description up to date, leaving the rest of it as it is: its checks (from
// the build's Markdown) or its node map (worked out here, from inside the
// project, against $AIL_BASE and linked at $AIL_SHA).
// Several projects' jobs write the same description at once, so after writing
// it reads the description back and tries again if another job's write lost
// this section.
//   bun scripts/pr-body.ts <owner/repo> <pr> <project> <checks.md>
//   bun scripts/pr-body.ts <owner/repo> <pr> <project> --map
import { readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { mapSectionFor, renderMap } from "../src/map.ts";
import { loadProject } from "../src/project.ts";
import { hasSection, sectionFor, upsertSection, type SectionKind } from "../src/report.ts";

const [repo, pr, project, file] = process.argv.slice(2);
if (!repo || !pr || !project || !file) throw new Error("usage: bun scripts/pr-body.ts <owner/repo> <pr> <project> <checks.md | --map>");
const kind: SectionKind = file === "--map" ? "map" : "checks";
const section = kind === "map"
  ? mapSectionFor(project, renderMap(loadProject(process.cwd()), process.env.AIL_BASE!, { at: process.env.AIL_SHA || undefined }))
  : sectionFor(project, readFileSync(file, "utf8"));

const gh = (...args: string[]) => {
  const r = Bun.spawnSync(["gh", "api", ...args], { stdout: "pipe", stderr: "pipe" });
  if (r.exitCode !== 0) throw new Error(r.stderr.toString().trim());
  return r.stdout.toString();
};
const read = () => (JSON.parse(gh(`repos/${repo}/pulls/${pr}`)).body as string | null) ?? "";

for (let attempt = 1; ; attempt++) {
  const body = read();
  if (hasSection(body, project, section, kind)) break;
  const out = join(tmpdir(), `ail-pr-body-${process.pid}.md`);
  writeFileSync(out, upsertSection(body, project, section, kind));
  gh("-X", "PATCH", `repos/${repo}/pulls/${pr}`, "-F", `body=@${out}`);
  await Bun.sleep(1000 + Math.random() * 2000 * attempt);
  if (hasSection(read(), project, section, kind)) break;
  if (attempt === 5) throw new Error("another job kept overwriting the description");
}
