// Screenshots of the proofs: each scenario's final screen, as the page set it.
import { expect, test } from "bun:test";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { loadProject } from "../src/project.ts";
import { captureScreens, changedScreens, inlineImages, junitTests, renderShots, takeShots, visualNodes } from "../src/shots.ts";
import { derivedCheckFile } from "../src/verify.ts";
import { KATA } from "./helpers.ts";

const installed = existsSync(join(KATA, "node_modules", "react"));
const chromium = await import("playwright").then(async ({ chromium }) => { await (await chromium.launch()).close(); return true; }).catch(() => false);

test("JUnit test names come back in order, unescaped, without skipped tests", () => {
  const xml = `<testsuite><testcase name="a &amp; b" classname=""/><testcase name="skipped" classname=""><skipped/></testcase><testcase name="it&apos;s &quot;c&quot;" classname=""></testcase></testsuite>`;
  expect(junitTests(xml)).toEqual(["a & b", `it's "c"`]);
});

test("a change is pictured in the changed node and in the nodes that use it directly", () => {
  const p = loadProject(KATA);
  expect(changedScreens(p, ["BoardView"])).toEqual(expect.arrayContaining(["BoardView", "PlayAGame", "WatchADemo"]));
  expect(changedScreens(p, ["BoardView"])).not.toContain("TicTacToe");
  expect(visualNodes(p).map((n) => n.name)).toContain("BoardView");
  expect(visualNodes(p).map((n) => n.name)).not.toContain("Rules"); // no look
});

test("screenshots are linked from the review under the given base", () => {
  const md = renderShots([{ node: "BoardView", test: "a win", file: "/out/board/board-view/01-a-win.png" }], "/out", "https://x.test/shots/");
  expect(md).toContain(`<img src="https://x.test/shots/board/board-view/01-a-win.png"`);
  expect(md).toContain("<b>BoardView</b> — 1 screen(s)");
});

test.skipIf(!installed)("each test's final screen is captured with the styles the page set", () => {
  const p = loadProject(KATA);
  const screens = captureScreens(p, derivedCheckFile(p, p.nodes.get("BoardView")!).file!);
  expect(screens.map((s) => s.test)).toEqual(["picking an empty square", "a taken square does nothing", "the winning line stands out"]);
  const win = screens[2]!.html;
  expect(win).toContain("var(--color-highlight)");
  // happy-dom would serialize `border: none` as invalid longhands; the page's own value survives
  expect(win).not.toContain("border-color: none");
});

test.skipIf(!installed || !chromium)("screenshots are rendered for every scenario of a node with a look", async () => {
  const out = mkdtempSync(join(tmpdir(), "ail-shots-test-"));
  const shots = await takeShots(loadProject(KATA), out, ["StatusLine"]);
  expect(shots.length).toBe(3);
  for (const s of shots) expect(readFileSync(s.file).subarray(1, 4).toString()).toBe("PNG");
  expect(JSON.parse(readFileSync(join(out, "shots.json"), "utf8")).length).toBe(3);
}, 60_000);

test.skipIf(!installed)("a test that adds something outside the component still pictures the whole screen", async () => {
  const { writeFileSync, rmSync } = await import("node:fs");
  const file = join(KATA, "checks", "zz-shots-leftover.test.tsx");
  writeFileSync(file, `import { test } from "bun:test";
import { render } from "@testing-library/react";
test("leaves a link behind", () => {
  render(<section><h2>Browser</h2></section>);
  const a = document.createElement("a"); a.textContent = "Open play"; document.body.appendChild(a);
});
`);
  try {
    const [screen] = captureScreens(loadProject(KATA), file);
    expect(screen!.html).toContain("<h2>Browser</h2>");
    expect(screen!.html).toContain("Open play");
  } finally { rmSync(file); }
});

test("images a test imported from disk are inlined, so the screenshot shows them", () => {
  const png = join(KATA, "..", "..", "docs", "cover.png");
  const html = inlineImages(`<img src="${png}" alt="a"><img src="/nope.png">`);
  expect(html).toContain('src="data:image/png;base64,');
  expect(html).toContain('src="/nope.png"');
});

test.skipIf(!installed || !chromium)("retaking a node's screenshots keeps the old ones in place while its tests run, since a page can import them", async () => {
  const { cpSync, readdirSync, symlinkSync, writeFileSync } = await import("node:fs");
  const { refreshNodeShots, nodeShotsDir } = await import("../src/shots.ts");
  const dir = mkdtempSync(join(tmpdir(), "ail-retake-test-"));
  cpSync(KATA, dir, { recursive: true, filter: (f) => !f.includes("node_modules") });
  symlinkSync(join(KATA, "node_modules"), join(dir, "node_modules"));
  const p = loadProject(dir);
  const n = p.nodes.get("StatusLine")!;
  const shotsDir = nodeShotsDir(p, n);
  const own = readdirSync(shotsDir).find((f) => f.endsWith(".png"))!;
  // The check imports one of the node's own screenshots, as a page that shows them (through the spec module) does.
  const check = derivedCheckFile(p, n).file!;
  writeFileSync(check, `import ownShot from ${JSON.stringify(join(shotsDir, own))};\nvoid ownShot;\n` + readFileSync(check, "utf8"));
  const shots = await refreshNodeShots(p, n);
  expect(shots.length).toBe(3);
  expect(readdirSync(shotsDir).filter((f) => f.endsWith(".png")).length).toBe(3);
});

test.skipIf(!installed)("each final screen comes with the steps that led to it: the screen before each action, and before time moves the app on", () => {
  const p = loadProject(KATA);
  const play = captureScreens(p, derivedCheckFile(p, p.nodes.get("PlayAGame")!).file!);
  const steps = (test: string) => play.find((s) => s.test === test)!.steps.map((s) => s.action);
  expect(steps("X always starts")).toEqual([]);
  // The test sets the board up with five moves: each one's screen is a step, named for the square clicked next.
  expect(steps("winning")).toEqual(["Row 1, column 1", "Row 2, column 2", "Row 1, column 2", "Row 3, column 1", "Row 1, column 3"].map((sq) => `click “${sq}, empty”`));
  const win = play.find((s) => s.test === "winning")!;
  expect(win.steps[0]!.html.match(/, empty"/g)?.length).toBe(9);
  expect(win.steps.at(-1)!.html).not.toBe(win.html);
  // The second click on a taken square changes nothing: the final screen shows that, so it is no step of its own.
  expect(steps("a taken square can't be picked")).toEqual(["click “Row 2, column 2, empty”"]);
  expect(steps("the computer answers")).toEqual(["click “Computer”", "click “Row 2, column 2, empty”", "time passes"]);
  // The demo moves on by itself; the test then clicks on the screen a poll last saw, and the step says so.
  const demo = captureScreens(p, derivedCheckFile(p, p.nodes.get("WatchADemo")!).file!).find((s) => s.test === "watch again")!;
  expect(demo.steps.slice(0, -1).every((s) => s.action === "time passes")).toBe(true);
  expect(demo.steps.at(-1)!.action).toBe("click “Watch again”");
  expect(demo.steps.length).toBeLessThanOrEqual(12);
}, 60_000);

test.skipIf(!installed || !chromium)("the steps are rendered beside the final screen, and listed under it in the index", async () => {
  const { cpSync, readdirSync, symlinkSync } = await import("node:fs");
  const { refreshNodeShots, nodeShotsDir, readShotsIndex } = await import("../src/shots.ts");
  const dir = mkdtempSync(join(tmpdir(), "ail-steps-test-"));
  cpSync(KATA, dir, { recursive: true, filter: (f) => !f.includes("node_modules") });
  symlinkSync(join(KATA, "node_modules"), join(dir, "node_modules"));
  const p = loadProject(dir);
  const q = p.nodes.get("PlayAGame")!;
  const shots = await refreshNodeShots(p, q);
  const withSteps = shots.filter((s) => s.steps?.length);
  expect(withSteps.find((s) => s.test === "winning")!.steps!.length).toBe(5);
  for (const s of withSteps) for (const [k, st] of s.steps!.entries()) {
    expect(st.file).toBe(s.file.replace(/\.png$/, `-step-${String(k + 1).padStart(2, "0")}.png`));
    expect(readFileSync(st.file).subarray(1, 4).toString()).toBe("PNG");
  }
  const idx = readShotsIndex(nodeShotsDir(p, q))!;
  expect(idx.shots.map((s) => s.steps?.map((t) => t.action) ?? [])).toEqual(shots.map((s) => s.steps?.map((t) => t.action) ?? []));
  expect(readdirSync(nodeShotsDir(p, q)).filter((f) => f.endsWith(".png")).length).toBe(shots.length + withSteps.reduce((a, s) => a + s.steps!.length, 0));
}, 120_000);

test("the steps are linked under the final screen, collapsed", () => {
  const md = renderShots([{ node: "PlayAGame", test: "winning", file: "/out/a/04-winning.png", steps: [{ action: "click “Row 1, column 1”", file: "/out/a/04-winning-step-01.png" }] }], "/out", "https://x.test/");
  expect(md).toContain("<details><summary>How it got there: 1 step(s)</summary>");
  expect(md).toContain(`1. before click “Row 1, column 1”<br><img src="https://x.test/a/04-winning-step-01.png"`);
  expect(md.indexOf("04-winning.png")).toBeLessThan(md.indexOf("04-winning-step-01.png"));
});
