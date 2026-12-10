// ail-derived-from: WatchADemo@732f0215b83b24a0
import { afterEach, expect, test } from "bun:test";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { WatchADemo } from "../../../src/gen/app/demo/watch-a-demo";

afterEach(() => {
  cleanup();
});

const pass = async (ms: number): Promise<void> => {
  await act(async () => {
    await new Promise<void>((resolve) => setTimeout(resolve, ms));
  });
};

const statusText = (): string => {
  const live = document.querySelector("[aria-live]");
  expect(live).not.toBeNull();
  return (live?.textContent ?? "").replace(/\s+/g, " ").trim();
};

const squares = (): HTMLElement[] => {
  const grid = screen.getByRole("grid");
  return Array.from(grid.querySelectorAll("button"));
};

const countMarks = (mark: "X" | "O"): number =>
  squares().filter((square) => (square.textContent ?? "").trim() === mark).length;

test("the demo starts on its own", () => {
  render(<WatchADemo />);
  expect(squares().length).toBe(9);
  expect(countMarks("X")).toBe(0);
  expect(countMarks("O")).toBe(0);
  expect(statusText()).toBe("X's turn");
});

test(
  "the computer plays both sides",
  async () => {
    render(<WatchADemo />);
    await pass(700);
    expect(countMarks("X")).toBe(1);
    expect(countMarks("O")).toBe(0);
    expect(statusText()).toBe("O's turn");
    await pass(600);
    expect(countMarks("X")).toBe(1);
    expect(countMarks("O")).toBe(1);
    expect(statusText()).toBe("X's turn");
  },
  10000,
);

test(
  "perfect play ends in a draw",
  async () => {
    render(<WatchADemo />);
    await waitFor(
      () => {
        expect(countMarks("X") + countMarks("O")).toBe(9);
      },
      { timeout: 9000, interval: 100 },
    );
    expect(statusText()).toBe("It's a draw");
    expect(screen.getByRole("button", { name: "Watch again" })).toBeTruthy();
  },
  12000,
);

test(
  "watch again",
  async () => {
    render(<WatchADemo />);
    const again = await waitFor(
      () => screen.getByRole("button", { name: "Watch again" }),
      { timeout: 9000, interval: 100 },
    );
    act(() => {
      fireEvent.click(again);
    });
    expect(countMarks("X")).toBe(0);
    expect(countMarks("O")).toBe(0);
    expect(statusText()).toBe("X's turn");
    expect(screen.queryByRole("button", { name: "Watch again" })).toBeNull();
  },
  12000,
);
