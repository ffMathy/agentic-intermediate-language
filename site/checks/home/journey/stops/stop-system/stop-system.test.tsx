// ail-derived-from: StopSystem@073233f2d686ca93
import { afterEach, expect, test } from "bun:test";
import { cleanup, render, within } from "@testing-library/react";
import { StopSystem } from "../../../../../src/gen/home/journey/stops/stop-system/stop-system";

afterEach(() => {
  cleanup();
});

const lines = [
  "node ComputerPlayer : fn   level: 3-system   @ai",
  "  why   Make \"the computer never loses\" true and provable, while still answering instantly.   <- Engine",
  "  what",
  "    choose(board: Board, me: Mark = \"O\") -> number    — precondition: the game on board is still playing",
  "    scoring, from me's point of view, where d counts the moves from board to the end of the game, this one included:",
  "      me wins → 10 − d;  me loses → d − 10;  draw → 0",
  "    tie-break: among equally scored moves, the lowest index",
  "    invariant: whatever the other player does, no game against choose ends in a win for the other player",
  "  how",
  "    decide full minimax over the remaining game tree, memoized by board",
  "      because there are at most 5,478 legal positions; exact search takes well under a millisecond and makes \"never loses\" provable",
  "      rejected hand-written heuristics (centre, corners, block, fork) because they are hard to prove correct and easy to get subtly wrong",
  "  verify",
  "    never loses: from the empty board, play every possible sequence of X moves against choose as O",
  "                 and assert that no game ends in a win for X",
];

const marks = [
  "never loses",
  "no game against choose ends in a win for the other player",
];

test("the system level", () => {
  render(<StopSystem />);

  const article = document.getElementById("stop-4");
  expect(article).not.toBeNull();
  if (article === null) return;
  expect(article.tagName.toLowerCase() === "article" || article.getAttribute("role") === "article").toBe(true);

  const stop = within(article);
  expect(
    stop.getByRole("heading", {
      level: 3,
      name: "System level: the promise becomes an algorithm and a proof.",
    }),
  ).toBeTruthy();

  const region = stop.getByRole("region", { name: "System-level spec excerpt" });
  const regionText = region.textContent ?? "";
  for (const line of lines) {
    expect(regionText).toContain(line);
  }

  const elements = Array.from(region.querySelectorAll("*"));
  for (const mark of marks) {
    const highlighted = elements.filter((el) => el.textContent === mark);
    expect(highlighted.length).toBeGreaterThan(0);
  }
});
