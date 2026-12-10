// ail-derived-from: HomePage@14dd49f2bd39b046
import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { HomePage } from "../../src/gen/home/home-page";

afterEach(() => {
  cleanup();
});

function normalized(text: string | null): string {
  return (text ?? "").replace(/\s+/g, " ").trim();
}

test("one story, in order", () => {
  render(<HomePage />);

  const h1s = screen.getAllByRole("heading", { level: 1 });
  expect(h1s.length).toBe(1);
  expect(normalized(h1s[0]!.textContent)).toBe(
    "Write one sentence. Watch it become working software.",
  );

  const h2s = screen
    .getAllByRole("heading", { level: 2 })
    .map((heading) => normalized(heading.textContent));
  expect(h2s).toEqual([
    "Between a prompt and the code, there is nothing to review.",
    "A tree of tasks, the same all the way down",
    "Follow one sentence all the way down",
    "Watch AIL build, and adopt",
    "One spec, three readers",
    "How a spec becomes code you can trust",
    "Review the spec and the screens. That's all.",
    "Already have an app? Adopt it.",
    "Browse the specs",
    "Start in two minutes",
  ]);
});

test("every top bar link has a place to land", () => {
  const { container } = render(<HomePage />);

  const ids = [
    "tree",
    "journey",
    "watch",
    "readers",
    "loop",
    "review",
    "adopt",
    "specs",
    "start",
  ];
  for (const id of ids) {
    expect(container.querySelector(`[id="${id}"]`)).not.toBeNull();
  }
});
