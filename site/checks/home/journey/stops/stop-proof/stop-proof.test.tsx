// ail-derived-from: StopProof@073a514264d590d4
import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import { StopProof } from "../../../../../src/gen/home/journey/stops/stop-proof/stop-proof";

afterEach(() => {
  cleanup();
});

const lines = [
  "// ail-derived-from: ComputerPlayer@0c990bfbddc62e20",
  "test(\"never loses\", () => {",
  "  …",
  "  explore(Array(9).fill(null), \"X\");",
  "  expect(games).toBeGreaterThan(0);",
  "  expect(xWins).toBe(0);",
  "});",
];

test("the proof", () => {
  render(<StopProof />);

  const article = screen
    .getAllByRole("article")
    .find((element) => element.id === "stop-6");
  expect(article).toBeDefined();
  const stop = article as HTMLElement;

  const heading = within(stop).getByRole("heading", {
    level: 3,
    name: "Proof: the verify line becomes a test that plays every game.",
  });
  expect(heading).toBeTruthy();

  const region = within(stop).getByRole("region", { name: "Derived check excerpt" });
  const text = region.textContent ?? "";
  let from = 0;
  for (const line of lines) {
    const at = text.indexOf(line, from);
    expect(at).toBeGreaterThanOrEqual(0);
    from = at + line.length;
  }

  const highlighted = Array.from(region.querySelectorAll("*")).filter(
    (element) => element.textContent === "never loses",
  );
  expect(highlighted.length).toBeGreaterThan(0);
});
