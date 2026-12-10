// ail-derived-from: StopBuild@df766b74eef4955b
import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import { StopBuild } from "../../../../../src/gen/home/journey/stops/stop-build/stop-build";

afterEach(() => {
  cleanup();
});

test("the build", () => {
  render(<StopBuild />);

  const article = document.getElementById("stop-5");
  expect(article).not.toBeNull();
  if (article === null) {
    return;
  }
  expect(article.tagName.toLowerCase()).toBe("article");
  expect(
    within(article).getByRole("heading", {
      level: 3,
      name: "Build: an agent compiles the node, seeing only its own slice.",
    }),
  ).toBeTruthy();

  const region = screen.getByRole("region", { name: "Generated code excerpt" });
  const text = region.textContent ?? "";
  const lines = [
    "/** choose(board: Board, me: Mark = \"O\") -> number — full minimax over the remaining game tree, memoized by board; among equally scored moves, the lowest index */",
    "export function choose(board: Board, me: Mark = \"O\"): number {",
    "  let bestIndex = -1;",
    "  let bestScore = -Infinity;",
    "  …",
    "  return bestIndex;",
    "}",
  ];
  let position = 0;
  for (const line of lines) {
    const found = text.indexOf(line, position);
    expect(found).toBeGreaterThanOrEqual(0);
    position = found + line.length;
  }

  expect(within(region).getAllByText("export function choose").length).toBeGreaterThan(0);
});
