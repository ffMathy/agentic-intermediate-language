// ail-derived-from: GetStarted@fe33257968e2252e
import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import { GetStarted } from "../../../../src/gen/home/sections/get-started/get-started";

afterEach(() => {
  cleanup();
});

function follows(first: Node, second: Node): boolean {
  return (first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
}

function expectCommandsInOrder(card: HTMLElement, commands: string[]): HTMLElement[] {
  const text = card.textContent ?? "";
  let last = -1;
  for (const command of commands) {
    const at = text.indexOf(command, last + 1);
    expect(at).toBeGreaterThan(last);
    last = at;
  }
  const buttons = commands.map((command) =>
    within(card).getByRole("button", { name: `Copy ${command}` }),
  );
  for (let i = 1; i < buttons.length; i++) {
    expect(follows(buttons[i - 1], buttons[i])).toBe(true);
  }
  return buttons;
}

test("in Claude Code", () => {
  render(<GetStarted />);
  const card = screen.getByRole("region", { name: "In Claude Code" });
  expectCommandsInOrder(card, [
    "/plugin marketplace add ffMathy/agentic-intermediate-language",
    "/plugin install ail@agentic-intermediate-language",
  ]);
});

test("in a terminal", () => {
  render(<GetStarted />);
  const card = screen.getByRole("region", { name: "In a terminal" });

  expectCommandsInOrder(card, ["bun add -g github:ffMathy/agentic-intermediate-language"]);

  const table = within(card).getByRole("table");
  const rows = within(table).getAllByRole("row");
  const dataRows = rows.filter((row) => within(row).queryAllByRole("cell").length > 0);
  expect(dataRows.length).toBe(3);
  const expected = ["ail build", "ail show [what]", "ail adopt"];
  dataRows.forEach((row, i) => {
    const cells = within(row).getAllByRole("cell");
    expect(cells.length).toBeGreaterThanOrEqual(2);
    expect((cells[0].textContent ?? "").trim()).toBe(expected[i]);
    expect((cells[1].textContent ?? "").trim().length).toBeGreaterThan(0);
  });

  const where = within(card).getByText(
    "Run these inside a project, meaning any folder with an ail.config.json. To try the tic-tac-toe demo from this page:",
  );
  expect(follows(table, where)).toBe(true);

  const buttons = expectCommandsInOrder(card, [
    "git clone https://github.com/ffMathy/agentic-intermediate-language",
    "cd agentic-intermediate-language && bun install && bun link",
    "cd examples/tictactoe && bun install && ail build",
    "ail show",
  ]);
  expect(follows(where, buttons[0])).toBe(true);
});

test("what to do next", () => {
  render(<GetStarted />);
  const heading = screen.getByRole("heading", { level: 2, name: "Start in two minutes" });
  const lead = screen.getByText(
    "Install it, then describe a feature in plain words. You get a spec you can review, and code that is checked against it.",
  );
  expect(follows(heading, lead)).toBe(true);

  const example = screen.getByRole("link", { name: "Read the Tic-Tac-Toe spec" });
  const repo = screen.getByRole("link", { name: "View on GitHub ↗" });
  expect(example.getAttribute("href")).toBe(
    "https://github.com/ffMathy/agentic-intermediate-language/tree/main/examples/tictactoe",
  );
  expect(repo.getAttribute("href")).toBe("https://github.com/ffMathy/agentic-intermediate-language");
  expect(follows(example, repo)).toBe(true);

  const cards = [
    screen.getByRole("region", { name: "In Claude Code" }),
    screen.getByRole("region", { name: "In Cursor" }),
    screen.getByRole("region", { name: "In GitHub Copilot" }),
    screen.getByRole("region", { name: "In a terminal" }),
  ];
  for (const card of cards) {
    expect(follows(card, example)).toBe(true);
    expect(card.contains(example)).toBe(false);
  }
});
