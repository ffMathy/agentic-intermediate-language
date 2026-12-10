// ail-derived-from: StopSystem@42c636a4283ef988
import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import { StopSystem } from "../../../../../src/gen/home/journey/stops/stop-system/stop-system";

afterEach(() => {
  cleanup();
});

const lines = [
  "node ComputerPlayer : fn   level: system   @ai",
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

  const article = screen
    .getAllByRole("article")
    .find((element) => element.id === "stop-4");
  expect(article).toBeDefined();
  const stop = article as HTMLElement;

  expect(
    within(stop).getByRole("heading", {
      level: 3,
      name: "System level: the promise becomes an algorithm and a proof.",
    }),
  ).toBeTruthy();

  const region = within(stop).getByRole("region", {
    name: "System-level spec excerpt",
  });
  const text = region.textContent ?? "";

  let position = -1;
  for (const line of lines) {
    const found = text.indexOf(line, position + 1);
    expect(found).toBeGreaterThan(position);
    position = found;
  }

  const elements = Array.from(region.querySelectorAll("*"));
  for (const mark of marks) {
    expect(elements.some((element) => element.textContent === mark)).toBe(true);
  }
});
