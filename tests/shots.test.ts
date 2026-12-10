// The committed proof screenshots, as a review shows them.
import { expect, test } from "bun:test";
import { loadProject } from "../src/project.ts";
import { changedScreens, renderShots } from "../src/shots.ts";
import { KATA } from "./helpers.ts";

test("a change is pictured in the changed node and in the nodes that use it directly", () => {
  const p = loadProject(KATA);
  expect(changedScreens(p, ["BoardView"])).toEqual(expect.arrayContaining(["BoardView", "PlayAGame", "WatchADemo"]));
  expect(changedScreens(p, ["BoardView"])).not.toContain("TicTacToe");
});

test("screenshots are linked from the review under the given base, a block per scenario", () => {
  const md = renderShots([{ node: "BoardView", test: "a win", file: "/out/board/board-view/01-a-win/final.png", ok: true }], "/out", "https://x.test/shots/");
  expect(md).toContain("<b>BoardView</b> — 1 screen(s)");
  expect(md).toContain("<details><summary>✅ a win</summary>");
  expect(md).toContain(`<img src="https://x.test/shots/board/board-view/01-a-win/final.png"`);
});

test("without a README (an older, flat screenshot), the steps are linked under the final screen, collapsed", () => {
  const md = renderShots([{ node: "PlayAGame", test: "winning", file: "/out/a/04-winning.png", steps: [{ action: "click “Row 1, column 1”", file: "/out/a/04-winning-step-01.png" }] }], "/out", "https://x.test/");
  expect(md).toContain("<details><summary>How it got there: 1 step(s)</summary>");
  expect(md).toContain(`1. before click “Row 1, column 1”<br><img src="https://x.test/a/04-winning-step-01.png"`);
  expect(md.indexOf("04-winning.png")).toBeLessThan(md.indexOf("04-winning-step-01.png"));
});
