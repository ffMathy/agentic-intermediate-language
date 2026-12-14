// Every check of a build, for a pull request's description.
import { expect, test } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { loadProject } from "../src/project.ts";
import { MAX_LINK, githubLink, hasSection, lastReportPath, prSection, projectKey, renderChecks, sectionFor, upsertSection, writeReport, type BuildReport } from "../src/report.ts";
import { nodeShotsDir, saveScreens } from "../src/shots.ts";
import { runBunTest } from "../src/verify.ts";
import { KATA, load, specFile, tempProject } from "./helpers.ts";

const installed = existsSync(join(KATA, "node_modules", "react"));

const report = (over: Partial<BuildReport> = {}): BuildReport => ({
  ok: false, text: "",
  check: {
    ok: false, glue: [], lint: [], plan: [],
    verify: {
      ok: false, typecheck: { kind: "typecheck", ok: true, severity: "error", detail: "" },
      results: [
        { node: "Receipt", ok: true, checks: [{ kind: "exists", ok: true, severity: "error", detail: "" }, { kind: "tests", ok: true, severity: "error", detail: "2 scenario(s) hold", tests: [{ name: "paying", ok: true }, { name: "paying <3", ok: true }] }] },
        { node: "Rules", ok: false, checks: [{ kind: "tests", ok: false, severity: "error", detail: "✗ a draw\nexpected 1", tests: [{ name: "a draw", ok: false }] }] },
        { node: "Colors", ok: true, checks: [{ kind: "exists", ok: true, severity: "error", detail: "" }] },
      ],
    },
  },
  ...over,
});

// A project with Receipt, a view an agent verifies, its screens saved as a build saves them.
const RECEIPT = "```ail\nnode Receipt : view   level: 2-experience\n  why   People see what they paid.   <- AreaA\n  what\n    Scenario: paying\n      Then the receipt is shown\n    Scenario: paying <3\n      Then one receipt is shown\n  look\n    layout    a card with the total\n```\n";
function receipt() {
  const dir = tempProject("areas");
  const area = join(dir, "a", "a.ail.md");
  writeFileSync(area, readFileSync(area, "utf8").replace("  uses  Price", "  uses  Price\n  children  Receipt"));
  writeFileSync(specFile(dir, "a/receipt/receipt.ail.md"), RECEIPT);
  const p = load(dir);
  const png = Buffer.from("png");
  saveScreens(p, p.nodes.get("Receipt")!, { node: "Receipt", runs: [
    { title: "paying", text: "Scenario: paying\nThen the receipt is shown", ok: true, why: "It is shown.", final: png, steps: [{ action: "click “Pay”", png }] },
    { title: "paying <3", ok: true, why: "One.", final: png, steps: [] },
  ] });
  return { dir, p: load(dir) };
}

test.skipIf(!installed)("a test run names every test, passed or failed", () => {
  const r = runBunTest(KATA, ["checks/engine/computer-player/computer-player.test.ts"]);
  expect(r.tests.length).toBeGreaterThan(0);
  expect(r.tests.every((t) => t.ok)).toBe(true);
});

test("a failed check, or one with screens, is a collapsible section; one that passed with nothing to show is named on one line", () => {
  const r = report();
  r.check!.verify.results.push({ node: "GameReducer", ok: true, checks: [{ kind: "tests", ok: true, severity: "error", detail: "2 passed", tests: [{ name: "a", ok: true }, { name: "b", ok: true }] }] });
  const md = renderChecks(receipt().p, r);
  expect(md).toContain("❌ **4 of 5 test(s) passed in 3 check(s)**");
  expect(md).toContain("<details><summary>✅ <b>Receipt</b> — 2/2 passed · 2 screen(s)</summary>"); // its committed screens
  expect(md).not.toContain("<b>GameReducer</b>");
  expect(md).toContain("✅ Also passed, with no screens: GameReducer 2/2");
  expect(md).toContain("<details><summary>❌ <b>Rules</b> — 0/1 passed</summary>");
  expect(md).toContain("- ❌ a draw");
  expect(md).toContain("expected 1");
  expect(md).toContain("✅ typecheck");
  expect(md).toContain("✅ 1 other node(s)"); // Colors: no tests, nothing failed
});

test("each scenario with screens is a block of its own: its README.md, its images linked where they are published", () => {
  const { dir, p } = receipt();
  const out = mkdtempSync(join(tmpdir(), "ail-report-"));
  const md = renderChecks(p, report(), { outDir: out, base: "https://x.test/s/" });
  expect(md).toContain("<details><summary>✅ <b>Receipt</b> — 2/2 passed · 2 screen(s)</summary>");
  expect(md).toContain("<details><summary>✅ paying · 1 step(s)</summary>");
  expect(md).toContain("<details><summary>✅ paying &lt;3</summary>");
  expect(md).toContain("**Steps** (1)");
  expect(md).toContain("1. at the start<br>");
  // The committed screenshots, copied where they are published.
  expect(md).toContain(`<img src="https://x.test/s/a/receipt/shots/01-paying/step-01.png"`);
  expect(md).toContain(`<img src="https://x.test/s/a/receipt/shots/01-paying/final.png"`);
  expect(existsSync(join(out, "a/receipt/shots/01-paying/final.png"))).toBe(true);
  expect(existsSync(join(nodeShotsDir(p, p.nodes.get("Receipt")!), "01-paying", "README.md"))).toBe(true);
  expect(dir).toBeTruthy();
});

test("without a place to publish them, only the tests are listed", () => {
  expect(renderChecks(loadProject(KATA), report())).not.toContain("<img");
});

test("a spec with errors says nothing was checked, and why", () => {
  const md = renderChecks(loadProject(KATA), report({ check: null, text: "✗ x.ail.md:3 bad" }));
  expect(md).toContain("the spec has errors, so nothing was checked");
  expect(md).toContain("✗ x.ail.md:3 bad");
});

test("a project's section in the description is added once, then replaced, leaving the rest alone", () => {
  const first = upsertSection("What this PR does.", "site", "one");
  expect(first).toBe("What this PR does.\n\n<!-- ail-checks:site -->\none\n<!-- /ail-checks:site -->\n");
  const both = upsertSection(first, "examples/tictactoe", "kata");
  const again = upsertSection(both, "site", "two");
  expect(again).toContain("What this PR does.");
  expect(again).toContain("<!-- ail-checks:site -->\ntwo\n<!-- /ail-checks:site -->");
  expect(again).not.toContain("one");
  expect(hasSection(again, "examples/tictactoe", "kata")).toBe(true);
  expect(upsertSection("", "site", "x")).toBe("<!-- ail-checks:site -->\nx\n<!-- /ail-checks:site -->\n");
});

test("a long section is cut short at a whole check", () => {
  const checks = Array.from({ length: 50 }, (_, i) => `<details><summary>${i}</summary>\n\n${"x".repeat(100)}\n\n</details>`).join("\n");
  const s = sectionFor("site", checks, 1000);
  expect(s.length).toBeLessThan(1100);
  expect(s.match(/<details>/g)!.length).toBe(s.match(/<\/details>/g)!.length);
  expect(s).toContain("Cut short");
});

test("screens link to the committed screenshot on GitHub, at the commit the build ran on", () => {
  const p = loadProject(KATA);
  const link = githubLink(p, "abc123");
  if (!link) return; // a checkout without a GitHub origin
  expect(link(join(KATA, "ail/ui/text/shots/01-content-is-shown/final.png"))).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/abc123\/examples\/tictactoe\/ail\/ui\/text\/shots\/01-content-is-shown\/final\.png\?raw=true$/);
  expect(projectKey(p)).toBe("examples/tictactoe");
});

test("for an agent, the last build's checks come between the project's markers", () => {
  const p = loadProject(KATA);
  const file = lastReportPath(p);
  const before = existsSync(file) ? readFileSync(file, "utf8") : null;
  try {
    writeReport(file, { ...report(), head: "abc123", dirty: true });
    const out = prSection(p);
    expect(out).toStartWith("! the build ran on uncommitted changes");
    const section = out.slice(out.indexOf("<!--"));
    expect(section).toStartWith("<!-- ail-checks:examples/tictactoe -->\n### AIL checks · `examples/tictactoe`");
    expect(section.trimEnd()).toEndWith("<!-- /ail-checks:examples/tictactoe -->");
    expect(upsertSection(upsertSection("Intro", "examples/tictactoe", "old"), "examples/tictactoe", section.split("\n").slice(1, -2).join("\n"))).toContain("Intro");
  } finally {
    if (before !== null) writeFileSync(file, before); else rmSync(file, { force: true });
  }
});

test("a build that ran only what a change affects says so", () => {
  const p = loadProject(KATA);
  expect(renderChecks(p, report({ affected: { since: "origin/main", nodes: ["BoardView", "Rules"] } }))).toContain("Only what changed since `origin/main` and what uses it: 2 node(s).");
  expect(renderChecks(p, report({ affected: { since: "origin/main", nodes: [] } }))).toContain("so no tests ran");
  expect(renderChecks(p, report({ affected: { since: "origin/main", nodes: ["Rules"], everything: ["package.json"] } }))).toContain("Every node is affected");
});

test("an affected node whose checks did not run again shows its last passing results, with its committed screens", () => {
  const { p } = receipt();
  const r = report({
    affected: { since: "origin/main", nodes: ["Receipt", "Rules"] },
    carried: [{ node: "Receipt", key: "k", tests: ["paying", "paying <3"] }, { node: "Price", key: "k", tests: ["a sum"] }],
  });
  r.check!.verify.results = r.check!.verify.results.filter((x) => x.node !== "Receipt");
  const out = renderChecks(p, r, { link: (f) => `https://x/${f.split("/").slice(-2).join("/")}` });
  expect(out).toContain("2 of them did not run again: nothing they test changed since their checks last passed");
  expect(out).toContain("passed when last run; nothing it tests changed since, so it did not run again");
  expect(out).toContain('<img src="https://x/01-paying/final.png"');
  expect(out).toContain("Price 1/1");
});

test("screens link to the commit that holds the build's own screenshots, and only that one", async () => {
  const { screensCommit, buildHead } = await import("../src/report.ts");
  const { nodeShotsDir } = await import("../src/shots.ts");
  const dir = tempProject("areas");
  const sh = (...a: string[]) => Bun.spawnSync(["git", ...a], { cwd: dir, stdout: "pipe" }).stdout.toString().trim();
  sh("init", "-q"); sh("-c", "user.email=a@b", "-c", "user.name=a", "commit", "-qam", "x", "--allow-empty");
  sh("add", "-A"); sh("-c", "user.email=a@b", "-c", "user.name=a", "commit", "-qm", "spec");
  const p = load(dir);
  const ran = buildHead(p);
  expect(ran.dirty).toBe(false);
  // the build writes its proof screenshots; that is not a change it ran on
  const shots = nodeShotsDir(p, p.nodes.get("Price")!);
  mkdirSync(shots, { recursive: true });
  writeFileSync(join(shots, "paying.png"), "png");
  expect(screensCommit(p, ran.head!)).toBe(ran.head!);
  sh("add", "-A"); sh("-c", "user.email=a@b", "-c", "user.name=a", "commit", "-qm", "shots");
  const withShots = sh("rev-parse", "HEAD");
  expect(screensCommit(p, ran.head!)).toBe(withShots);
  // a spec change committed after them leaves the links where the screenshots are, not at the commit the build ran
  // on, which doesn't hold them
  writeFileSync(join(dir, "a", "a.ail.md"), readFileSync(join(dir, "a", "a.ail.md"), "utf8") + "\n");
  sh("-c", "user.email=a@b", "-c", "user.name=a", "commit", "-qam", "spec change");
  expect(screensCommit(p, ran.head!)).toBe(withShots);
});

test("screens of a build whose output was committed together with other changes link to the commit the build ran on", async () => {
  const { screensCommit, buildHead } = await import("../src/report.ts");
  const { nodeShotsDir } = await import("../src/shots.ts");
  const dir = tempProject("areas");
  const sh = (...a: string[]) => Bun.spawnSync(["git", ...a], { cwd: dir, stdout: "pipe" }).stdout.toString().trim();
  sh("init", "-q"); sh("add", "-A"); sh("-c", "user.email=a@b", "-c", "user.name=a", "commit", "-qm", "spec");
  const p = load(dir);
  const ran = buildHead(p);
  const shots = nodeShotsDir(p, p.nodes.get("Price")!);
  mkdirSync(shots, { recursive: true });
  writeFileSync(join(shots, "paying.png"), "png");
  writeFileSync(join(dir, "a", "a.ail.md"), readFileSync(join(dir, "a", "a.ail.md"), "utf8") + "\n");
  sh("add", "-A"); sh("-c", "user.email=a@b", "-c", "user.name=a", "commit", "-qm", "shots and a spec change");
  expect(screensCommit(p, ran.head!)).toBe(ran.head!);
});

test("a long section is cut after a whole check, though scenarios nest in checks", () => {
  const check = (i: number) => `<details><summary>${i}</summary>\n\n<details><summary>s</summary>\n\n${"x".repeat(100)}\n\n</details>\n\n</details>`;
  const s = sectionFor("site", Array.from({ length: 20 }, (_, i) => check(i)).join("\n"), 1000);
  expect(s.length).toBeLessThan(1100);
  expect(s.match(/<details>/g)!.length).toBe(s.match(/<\/details>/g)!.length);
  expect(s).toContain("Cut short");
});

test("too long with every step's screen, a scenario lists its steps and links its README for them", () => {
  const { p } = receipt();
  const md = renderChecks(p, report(), { link: (f) => `https://x/raw/${f.split("/").slice(-2).join("/")}`, doc: (f) => `https://x/blob/${f.split("/").slice(-2).join("/")}` });
  expect(md).toContain("[Every step with its screen](https://x/blob/01-paying/README.md)");
  expect(md).toContain("1. at the start\n");
  expect(md).not.toContain("step-01.png");
  expect(md).toContain('<img src="https://x/raw/01-paying/final.png"');
});

test("too long even so, each scenario is one line that links its README, the proof with every step and screen", () => {
  const { p } = receipt();
  const md = renderChecks(p, report(), { link: (f) => `https://x/raw/${f.split("/").slice(-2).join("/")}`, doc: (f) => `https://x/blob/${f.split("/").slice(-2).join("/")}`, readmes: true });
  expect(md).toContain("[paying](https://x/blob/01-paying/README.md) · 1 step(s)");
  expect(md).not.toContain("<img");
  expect(md).not.toContain("<details>");
  expect(md).not.toContain("```");
});

test("in its shortest form, a failure no README tells is one line, and every check is kept", () => {
  const { p } = receipt();
  const r = report();
  const res = r.check!.verify.results[0]!;
  res.ok = false;
  res.checks.push({ kind: "tests", ok: false, severity: "error", detail: "STOP: " + "the scenario needs a window. ".repeat(40) } as never);
  const md = renderChecks(p, r, { link: () => null, doc: () => null, readmes: true });
  const line = md.split("\n").find((l) => l.startsWith("> ❌ tests: STOP"));
  expect(line).toBeDefined();
  expect(line!.length).toBeLessThan(320);
  expect(line).toEndWith("…");
  expect(sectionFor("x", md)).not.toContain("Cut short");
});

test("a page link too long for a description links its folder instead, which GitHub shows with its README", () => {
  const p = loadProject(KATA);
  const link = githubLink(p, "0123456789abcdef0123456789abcdef01234567", false);
  if (!link) return; // a checkout without a GitHub origin
  const short = link(join(KATA, "ail/ui/text/shots/01-x/README.md"));
  expect(short).toContain("/blob/0123456789ab/");
  expect(short).toEndWith("/README.md");
  const deep = link(join(KATA, `ail/ui/${"deeper/".repeat(8)}shots/01-${"a-long-scenario-name-".repeat(2)}/README.md`));
  expect(deep).toContain("/tree/0123456789ab/");
  expect(deep).not.toEndWith("README.md");
  expect(deep.length).toBeLessThan(MAX_LINK);
  // the scenario's folder still too long: the nearest folder above it that is short enough (its node's shots/)
  const deeper = link(join(KATA, `ail/ui/${"deeper/".repeat(9)}shots/01-${"a-long-scenario-name-".repeat(3)}/README.md`));
  expect(deeper.length).toBeLessThan(MAX_LINK);
  expect(deeper).toContain("/tree/0123456789ab/");
  expect(deeper).toContain("/ail/ui/deeper/");
  // images are files, not pages: they keep their own link
  expect(githubLink(p, "abc123")!(join(KATA, "a.png"))).toEndWith("a.png?raw=true");
});

test("a scenario no machine could perform yet is listed in the checks with what it needs, and the build output too", async () => {
  const { p } = receipt();
  const { readLock, writeLock } = await import("../src/lock.ts");
  const lock = readLock(p);
  lock.checked = { ...lock.checked, Receipt: { key: "k", tests: ["paying"], elsewhere: [{ test: "paying <3", needs: "Windows" }], on: ["linux"] } };
  writeLock(p, lock);
  const r = report();
  r.check!.verify.results[0]!.checks[1]!.elsewhere = [{ test: "paying <3", needs: "Windows" }];
  const md = renderChecks(p, r);
  expect(md).toContain("⏭️ **1 scenario(s) not performed**");
  expect(md).toContain("- ⏭️ paying &lt;3 — not performed: needs Windows (tried on Linux)");
  const { formatOwed } = await import("../src/build.ts");
  expect(formatOwed(p)).toContain("    Receipt · paying <3: needs Windows (tried on Linux)");
});
