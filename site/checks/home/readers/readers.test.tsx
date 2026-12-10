// ail-derived-from: Readers@c818554bec0d9875
import { afterEach, expect, test } from "bun:test";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Readers } from "../../../src/gen/home/readers/readers";

afterEach(() => {
  cleanup();
});

test("the first reader", () => {
  render(<Readers />);
  const stakeholder = screen.getByRole("tab", { name: "Stakeholder" });
  expect(stakeholder.getAttribute("aria-selected")).toBe("true");
  const panel = screen.getByRole("tabpanel");
  expect(panel.textContent ?? "").toContain("PRODUCT LEVEL");
});

test("picking another reader", () => {
  render(<Readers />);
  act(() => {
    fireEvent.click(screen.getByRole("tab", { name: "Engineer" }));
  });
  expect(screen.getByRole("tab", { name: "Engineer" }).getAttribute("aria-selected")).toBe("true");
  expect(screen.getByRole("tab", { name: "Stakeholder" }).getAttribute("aria-selected")).not.toBe("true");
  const panel = screen.getByRole("tabpanel");
  expect(panel.textContent ?? "").toContain("SYSTEM LEVEL");
});

test("arrow keys", () => {
  render(<Readers />);
  const stakeholder = screen.getByRole("tab", { name: "Stakeholder" });
  act(() => {
    stakeholder.focus();
  });
  expect(document.activeElement).toBe(stakeholder);
  act(() => {
    fireEvent.keyDown(stakeholder, { key: "ArrowLeft" });
  });
  const engineer = screen.getByRole("tab", { name: "Engineer" });
  expect(engineer.getAttribute("aria-selected")).toBe("true");
  expect(document.activeElement).toBe(engineer);
});
