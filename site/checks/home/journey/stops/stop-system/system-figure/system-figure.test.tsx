// ail-derived-from: SystemFigure@e89892fa9869c67c
import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { SystemFigure } from "../../../../../../src/gen/home/journey/stops/stop-system/system-figure/system-figure";

afterEach(() => {
  cleanup();
});

test("the picture", () => {
  render(<SystemFigure />);
  const image = screen.getByRole("img", {
    name: "A tree of possible games: every ending is an O win or a draw, never an X win",
  });
  expect(image).toBeTruthy();
  const text = image.textContent ?? "";
  expect(text).toContain("O wins");
  expect(text).toContain("draw");
  expect(text).toContain("X wins: never");
});
