// A part (a node that takes props) is performed on the parts site when the target has one: a separate app the compiler
// writes, that shows each part alone, one page per scenario, at /<its spec folder>/<the scenario's slug>. Without one,
// it is performed in the app, where its users show it.
import { afterAll, beforeAll, expect, test } from "bun:test";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { compileTask, submit } from "../src/compile.ts";
import { compileHash } from "../src/hash.ts";
import { lint } from "../src/lint.ts";
import { readLock } from "../src/lock.ts";
import { isPart, ownFiles, partPages, partsEntryPath, stagePath } from "../src/parts.ts";
import { performNode } from "../src/perform.ts";
import { getProvider } from "../src/providers/index.ts";
import { load, mockFile, specFile, tempProject } from "./helpers.ts";

const BADGE = "```ail\nnode Badge : view   level: 2-experience\n  why   A count is seen at a glance.   <- AreaA\n  what\n    Scenario: a count\n      Given the count 3\n      Then the badge says \"3\"\n    Scenario: nothing to count\n      Given the count 0\n      Then the badge is empty\n  look\n    badge    a round label\n  binds\n    props    count: number\n```\n";

/** The areas fixture with a part, Badge, and (unless `site` is false) a parts site in its target. */
function project(site = true) {
  const dir = tempProject("areas");
  const area = join(dir, "a", "a.ail.md");
  writeFileSync(area, readFileSync(area, "utf8").replace("  uses  Price", "  uses  Price\n  children  Badge"));
  writeFileSync(specFile(dir, "a/badge/badge.ail.md"), BADGE);
  if (site) {
    const root = join(dir, "root.ail.md");
    writeFileSync(root, readFileSync(root, "utf8").replace("  generated  src/gen/**", "  path.system  src/gen/main.tsx\n  path.stage   src/gen/{dir}/{kebab}.stage.tsx\n  path.parts   src/gen/parts.tsx\n  stage        a stage exports `stages`, from each page's path to a component\n  generated  src/gen/**"));
  }
  const p = load(dir);
  return { dir, p, n: p.nodes.get("Badge")! };
}

test("a node an agent verifies that takes props is a part, with a page per scenario under its spec folder", () => {
  const { p, n } = project();
  expect(isPart(n)).toBe(true);
  expect(isPart(p.nodes.get("Price")!)).toBe(false);
  expect(partPages(n).map((g) => g.path)).toEqual(["/a/badge/a-count", "/a/badge/nothing-to-count"]);
  expect(stagePath(p, n)).toBe("src/gen/a/badge/badge.stage.tsx");
  expect(ownFiles(p, n)).toEqual(["src/gen/a/badge/badge.tsx", "src/gen/a/badge/badge.stage.tsx"]);
  // The root writes the parts site's entry beside the app's.
  expect(partsEntryPath(p, p.nodes.get("Shop")!)).toBe("src/gen/parts.tsx");
});

test("a parts site is optional, but half of one fails lint", () => {
  // No parts site: the part is performed in the app, where its users show it.
  expect(lint(project(false).p).filter((d) => d.code === "no-parts-site")).toEqual([]);
  expect(lint(project().p).filter((d) => d.code === "no-parts-site")).toEqual([]);
  const { dir } = project();
  const root = join(dir, "root.ail.md");
  writeFileSync(root, readFileSync(root, "utf8").replace(/\n  path\.parts .*/, ""));
  const half = lint(load(dir)).filter((d) => d.code === "no-parts-site");
  expect(half).toHaveLength(1);
  expect(half[0]!.message).toContain("`path.parts`");
});

test("a part's compile writes its stage too, and the root's lists every page; both are recorded in the lock", () => {
  const { p, n } = project();
  const task = compileTask(p, n);
  expect(task).toContain("=== FILE: src/gen/a/badge/badge.stage.tsx ===");
  expect(task).toContain("- /a/badge/nothing-to-count: nothing to count");
  expect(task).toContain("Follow the target's `stage` convention.");
  const root = compileTask(p, p.nodes.get("Shop")!);
  expect(root).toContain("=== FILE: src/gen/parts.tsx ===");
  expect(root).toContain("- Badge, stage src/gen/a/badge/badge.stage.tsx:");
  // Without its stage, a part's code is refused.
  const code = 'export function Badge({ count }: { count: number }) { return count ? String(count) : ""; }\n';
  expect(submit(p, n, { "src/gen/a/badge/badge.tsx": code }).error).toContain("no content for src/gen/a/badge/badge.stage.tsx");
  const stage = 'import { Badge } from "./badge.tsx";\nexport const stages = { "/a/badge/a-count": () => Badge({ count: 3 }) };\n';
  const r = submit(p, n, { "src/gen/a/badge/badge.tsx": code, "src/gen/a/badge/badge.stage.tsx": stage });
  expect(r.error).toBeUndefined();
  expect(Object.keys(readLock(p).nodes.Badge!.files)).toEqual(["src/gen/a/badge/badge.tsx", "src/gen/a/badge/badge.stage.tsx"]);
});

test("adding a scenario to a part rebuilds the root, whose parts site serves the new page", () => {
  const { dir, p } = project();
  const before = compileHash(p, p.nodes.get("Shop")!);
  writeFileSync(specFile(dir, "a/badge/badge.ail.md"), BADGE.replace("  look", "    Scenario: many\n      Given the count 120\n      Then the badge says \"99+\"\n  look"));
  expect(compileHash(load(dir), load(dir).nodes.get("Shop")!)).not.toBe(before);
});

// The parts site: a page per path, as the stage sets it up.
let server: ReturnType<typeof Bun.serve>;
let browser: import("playwright").Browser;
beforeAll(async () => {
  server = Bun.serve({ port: 0, fetch: (req) => new Response(`<!doctype html><html><body><h1>Badge</h1><p>${new URL(req.url).pathname}</p></body></html>`, { headers: { "content-type": "text/html" } }) });
  browser = await (await import("playwright")).chromium.launch();
});
afterAll(async () => { await browser?.close(); server?.stop(true); });

test("the agent performs each scenario of a part from its own page of the parts site", async () => {
  const { dir, p, n } = project();
  const seen: string[] = [];
  const provider = getProvider(`mock:${mockFile(dir, { "Badge#perform": [
    '{"do": "done", "pass": true, "why": "It says 3."}',
    '{"do": "done", "pass": true, "why": "It is empty."}',
  ] })}`);
  const spy = { ...provider, complete: async (req: Parameters<typeof provider.complete>[0]) => { seen.push(req.prompt); return provider.complete(req); } };
  const perf = await performNode(p, n, { provider: spy, browser, url: `http://localhost:${server.port}/`, parts: true });
  expect(perf.runs.map((r) => r.ok)).toEqual([true, true]);
  expect(seen[0]).toContain("## The parts site");
  expect(seen[0]).toContain(`the page now open is http://localhost:${server.port}/a/badge/a-count`);
  expect(seen[1]).toContain("/a/badge/nothing-to-count");
  expect(seen[0]).not.toContain("Shown by these nodes");
});
