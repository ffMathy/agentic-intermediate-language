// ail-derived-from: JumpGauge@fb952e805f5e9b88
import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import { JumpGauge } from "../../../../src/gen/home/journey/jump-gauge/jump-gauge";

afterEach(() => {
  cleanup();
});

const precedes = (a: Node, b: Node): boolean =>
  (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;

test("every pill leads to its stop", () => {
  render(<JumpGauge />);
  const nav = screen.getByRole("navigation", { name: "Journey stops" });
  const names = [
    "1 Idea",
    "2 Product",
    "3 Experience",
    "4 System",
    "5 Build",
    "6 Proof",
    "7 Play",
  ];
  const links = within(nav).getAllByRole("link");
  expect(links.map((link) => link.textContent?.trim())).toEqual(names);
  names.forEach((name, i) => {
    const link = within(nav).getByRole("link", { name });
    expect(link.getAttribute("href")).toBe(`#stop-${i + 1}`);
    expect(links[i]).toBe(link);
  });
});

test("the gauge shows which stops are the spec", () => {
  render(<JumpGauge />);
  const nav = screen.getByRole("navigation", { name: "Journey stops" });
  const specLabel = within(nav).getByText("The spec: three levels");
  const outLabel = within(nav).getByText("What it becomes");
  const product = within(nav).getByRole("link", { name: "2 Product" });
  const build = within(nav).getByRole("link", { name: "5 Build" });
  expect(precedes(specLabel, product)).toBe(true);
  expect(precedes(outLabel, build)).toBe(true);
});
