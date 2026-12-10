// ail-derived-from: PlayAGame@a8f851a7057bbab2
import { afterEach, expect, test } from "bun:test";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { PlayAGame } from "../../../src/gen/app/play/play-a-game";

afterEach(() => {
  cleanup();
});

function squares(): HTMLButtonElement[] {
  const grid = screen.getByRole("grid");
  const buttons = within(grid).getAllByRole("button") as HTMLButtonElement[];
  expect(buttons.length).toBe(9);
  return buttons;
}

function markOf(square: HTMLElement): string {
  const text = (square.textContent ?? "").trim();
  if (text === "X" || text === "O") {
    return text;
  }
  return "";
}

function marks(): string[] {
  return squares().map(markOf);
}

function statusText(): string {
  const el = document.querySelector("[aria-live], [role='status']");
  expect(el).not.toBeNull();
  return (el?.textContent ?? "").replace(/\s+/g, " ").trim();
}

function pick(index: number): void {
  fireEvent.click(squares()[index]);
}

function look(square: HTMLElement): string {
  return `${square.getAttribute("style") ?? ""}|${square.className}`;
}

function chooseComputer(): void {
  for (const role of ["radio", "button", "tab", "menuitemradio"]) {
    const option = screen.queryByRole(role, { name: "Computer" });
    if (option) {
      fireEvent.click(option);
      return;
    }
  }
  const select = screen.getByRole("combobox", { name: "Opponent" }) as HTMLSelectElement;
  const option = within(select).getByRole("option", { name: "Computer" }) as HTMLOptionElement;
  fireEvent.change(select, { target: { value: option.value } });
}

test("X always starts", () => {
  render(<PlayAGame />);
  expect(statusText()).toBe("X's turn");
});

test("taking turns", () => {
  render(<PlayAGame />);
  pick(4);
  expect(markOf(squares()[4])).toBe("X");
  expect(statusText()).toBe("O's turn");
});

test("a taken square can't be picked", () => {
  render(<PlayAGame />);
  pick(4);
  const before = marks();
  pick(4);
  expect(marks()).toEqual(before);
  expect(markOf(squares()[4])).toBe("X");
  expect(statusText()).toBe("O's turn");
});

test("winning", () => {
  render(<PlayAGame />);
  pick(0);
  pick(4);
  pick(1);
  pick(6);
  expect(statusText()).toBe("X's turn");
  const topLeftBefore = look(squares()[0]);
  pick(2);
  expect(statusText()).toBe("X wins!");
  const after = squares();
  expect(look(after[0])).not.toBe(topLeftBefore);
  expect(look(after[1])).toBe(look(after[0]));
  expect(look(after[2])).toBe(look(after[0]));
  for (const square of after) {
    expect(square.disabled).toBe(true);
  }
  const before = marks();
  pick(8);
  expect(marks()).toEqual(before);
  expect(statusText()).toBe("X wins!");
});

test("draw", () => {
  render(<PlayAGame />);
  for (const index of [0, 1, 2, 4, 3, 5, 7, 6]) {
    pick(index);
  }
  pick(8);
  expect(statusText()).toBe("It's a draw");
});

test("new game", () => {
  render(<PlayAGame />);
  for (const index of [0, 4, 1, 6, 2]) {
    pick(index);
  }
  expect(statusText()).toBe("X wins!");
  fireEvent.click(screen.getByRole("button", { name: "New game" }));
  expect(marks()).toEqual(["", "", "", "", "", "", "", "", ""]);
  expect(statusText()).toBe("X's turn");
});

test("the computer answers", async () => {
  render(<PlayAGame />);
  chooseComputer();
  pick(4);
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 450));
  });
  const current = marks();
  expect(current[4]).toBe("X");
  expect(current.filter((m) => m === "X").length).toBe(1);
  expect(current.filter((m) => m === "O").length).toBe(1);
  expect(statusText()).toBe("X's turn");
});
