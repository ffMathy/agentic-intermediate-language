// ail-derived-from: Journey@a7d050fbc3749ef8
import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import { Journey } from "../../../src/gen/home/journey/journey";

afterEach(() => {
  cleanup();
});

test("seven stops in order", () => {
  const { container } = render(<Journey />);
  const section = container.querySelector("#journey");
  expect(section).not.toBeNull();
  const band = section as HTMLElement;

  const headings = within(band).getAllByRole("heading", { level: 3 });
  expect(headings.length).toBe(7);
  expect(headings[0].textContent).toBe("It starts with what the product owner wants.");
  expect(headings[6].textContent).toBe("The result: try to beat it.");

  const stops = [1, 2, 3, 4, 5, 6, 7].map((n) => band.querySelector(`#stop-${n}`));
  for (const stop of stops) {
    expect(stop).not.toBeNull();
  }
  for (let i = 0; i < stops.length - 1; i++) {
    const current = stops[i] as Element;
    const next = stops[i + 1] as Element;
    expect(current.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  }
});

test("the thread is explained", () => {
  render(<Journey />);
  expect(screen.getByText("the thread we are following")).toBeTruthy();
});
