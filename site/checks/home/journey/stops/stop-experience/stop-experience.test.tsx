// ail-derived-from: StopExperience@5e4fb263422bc5b0
import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import { StopExperience } from "../../../../../src/gen/home/journey/stops/stop-experience/stop-experience";

afterEach(() => {
  cleanup();
});

test("the experience level", () => {
  render(<StopExperience />);

  const article = screen
    .getAllByRole("article")
    .find((element) => element.id === "stop-3");
  expect(article).toBeDefined();
  if (!article) return;

  within(article).getByRole("heading", {
    level: 3,
    name: "Experience level: what the player sees, as scenarios anyone can test.",
  });

  const region = within(article).getByRole("region", {
    name: "Experience-level spec excerpt",
  });
  const text = region.textContent ?? "";
  const lines = [
    "node PlayAGame : flow   level: 2-experience",
    "  …",
    "    Scenario: the computer answers",
    "      Given the opponent is the computer",
    "      When X picks a square",
    "      Then shortly after, the computer places an O",
    "      And the status says \"X's turn\" again",
    "  how",
    "    decide the computer answers after 300 ms",
    "      because an instant answer feels like the player's own move didn't count",
    "      rejected a random pause because it makes behaviour unpredictable and tests slow",
  ];
  let position = 0;
  for (const line of lines) {
    const found = text.indexOf(line, position);
    expect(found).toBeGreaterThanOrEqual(0);
    position = found + line.length;
  }

  const highlighted = Array.from(region.querySelectorAll("*")).filter(
    (element) => element.textContent === "the computer places an O",
  );
  expect(highlighted.length).toBeGreaterThan(0);
});
