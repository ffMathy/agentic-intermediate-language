// ail-derived-from: HeroFigure@fa00c3b73a528a98
import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { HeroFigure } from "../../../../src/gen/home/hero/hero-figure/hero-figure";

afterEach(() => {
  cleanup();
});

test("the picture is described", () => {
  render(<HeroFigure />);

  const image = screen.getByRole("img", {
    name: "One sentence sinks through three levels of spec and comes out as code and a game board",
  });
  expect(image).toBeTruthy();

  const texts = Array.from(image.querySelectorAll("text")).map((element) =>
    (element.textContent ?? "").trim(),
  );

  for (const expected of [
    "Tic-Tac-Toe.",
    "The computer never loses.",
    "Product",
    "Experience",
    "System",
  ]) {
    expect(texts).toContain(expected);
  }
});
