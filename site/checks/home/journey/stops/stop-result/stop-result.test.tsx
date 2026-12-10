// ail-derived-from: StopResult@20263c49f38a1d7e
import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import { StopResult } from "../../../../../src/gen/home/journey/stops/stop-result/stop-result";

afterEach(() => {
  cleanup();
});

test("the result", () => {
  render(<StopResult />);

  const article = screen
    .getAllByRole("article")
    .find((element) => element.id === "stop-7");
  expect(article).toBeDefined();
  if (!article) return;

  expect(
    within(article).getByRole("heading", {
      level: 3,
      name: "The result: try to beat it.",
    }),
  ).toBeTruthy();

  const region = within(article).getByRole("region", {
    name: "The promise, one last time",
  });
  expect(region.textContent ?? "").toContain("    4. The computer never loses.");
  const highlighted = within(region).getByText("The computer never loses.");
  expect(highlighted).toBeTruthy();
  expect(highlighted.textContent).toBe("The computer never loses.");

  expect(article.textContent ?? "").toContain(
    "Apart from a short index.html, none of its code was written by hand.",
  );
});
