// ail-derived-from: GapStrip@6642c23a642b1506
import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { GapStrip } from "../../../../src/gen/home/sections/gap-strip/gap-strip";

afterEach(() => {
  cleanup();
});

test("three cards", () => {
  render(<GapStrip />);

  const heading = screen.getByRole("heading", {
    level: 2,
    name: "Between a prompt and the code, there is nothing to review.",
  });
  const eyebrow = screen.getByText("THE PROBLEM");
  expect(
    eyebrow.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();

  const cardHeadings = screen.getAllByRole("heading", { level: 3 });
  expect(cardHeadings.map((h) => h.textContent)).toEqual([
    "A prompt is too vague",
    "Code is too detailed",
    "AIL is the layer in between",
  ]);
});
