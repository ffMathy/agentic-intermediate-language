// ail-derived-from: PullRequestDiff@0af00ad7452eb493
import { afterEach, expect, test } from "bun:test";
import { cleanup, render } from "@testing-library/react";
import { PullRequestDiff } from "../../../../../src/gen/home/review/sample-pull-request/pull-request-diff/pull-request-diff";

afterEach(() => {
  cleanup();
});

function hasElementWithText(root: HTMLElement, text: string): boolean {
  return Array.from(root.querySelectorAll("*")).some(
    (element) => element.textContent === text,
  );
}

test("the spec change", () => {
  const { container } = render(<PullRequestDiff />);

  expect(
    hasElementWithText(container, "examples/tictactoe/ail/app/demo/demo.ail.md"),
  ).toBe(true);
  expect(hasElementWithText(container, "+    Scenario: watch again")).toBe(true);
  expect(
    hasElementWithText(
      container,
      "-    layout   stack(v, gap: space.4, align: center) [ StatusLine, BoardView ]",
    ),
  ).toBe(true);
});
