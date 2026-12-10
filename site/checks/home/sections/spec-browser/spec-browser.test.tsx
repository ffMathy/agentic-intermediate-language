// ail-derived-from: SpecBrowser@3f5a013c4f3f3024
import { afterEach, beforeEach, expect, test } from "bun:test";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { SpecBrowser } from "../../../../src/gen/home/sections/spec-browser/spec-browser";
import { specProjects } from "../../../../src/gen/spec";

beforeEach(() => {
  if (typeof Element.prototype.scrollIntoView !== "function") {
    Element.prototype.scrollIntoView = () => {};
  }
  window.history.replaceState(null, "", window.location.pathname);
});

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", window.location.pathname);
});

function projectButton(name: string): HTMLElement {
  const group = screen.getByRole("group", { name: "Projects" });
  return within(group).getByRole("button", { name });
}

function fileButton(path: string): HTMLElement {
  return screen.getByRole("button", { name: path });
}

test("the demo's spec is shown first", () => {
  render(<SpecBrowser />);
  expect(projectButton("Tic-Tac-Toe demo").getAttribute("aria-pressed")).toBe("true");
  expect(fileButton("tictactoe.ail.md").getAttribute("aria-pressed")).toBe("true");
  const region = screen.getByRole("region", { name: "Source of tictactoe.ail.md" });
  expect(region.textContent ?? "").toContain("node TicTacToe : system");
});

test("picking another file", () => {
  render(<SpecBrowser />);
  act(() => {
    fireEvent.click(fileButton("board/board-view/board-view.ail.md"));
  });
  expect(fileButton("board/board-view/board-view.ail.md").getAttribute("aria-pressed")).toBe("true");
  expect(fileButton("tictactoe.ail.md").getAttribute("aria-pressed")).not.toBe("true");
  const region = screen.getByRole("region", {
    name: "Source of board/board-view/board-view.ail.md",
  });
  expect(region.textContent ?? "").toContain("node BoardView : view");
});

test("showing this website's spec", () => {
  const site = specProjects.find((p) => p.key === "site");
  expect(site).toBeDefined();
  if (!site) return;
  render(<SpecBrowser />);
  act(() => {
    fireEvent.click(projectButton("This website"));
  });
  expect(projectButton("This website").getAttribute("aria-pressed")).toBe("true");
  expect(projectButton("Tic-Tac-Toe demo").getAttribute("aria-pressed")).not.toBe("true");
  const first = site.files[0];
  expect(first).toBeDefined();
  if (!first) return;
  expect(fileButton(first.path).getAttribute("aria-pressed")).toBe("true");
  expect(document.body.textContent ?? "").toContain(
    `${site.nodeCount} nodes in ${site.files.length} files`,
  );
});

test("a screenshot beside its spec", () => {
  render(<SpecBrowser />);
  const shotPath = "board/board-view/shots/01-picking-an-empty-square.png";
  act(() => {
    fireEvent.click(fileButton(shotPath));
  });
  expect(fileButton(shotPath).getAttribute("aria-pressed")).toBe("true");
  expect(
    screen.getByRole("img", {
      name: "Screenshot at the end of the check “picking an empty square”",
    }),
  ).toBeTruthy();
  const file = fileButton("board/board-view/board-view.ail.md");
  const folders = screen.getAllByText("board/board-view/shots/");
  expect(folders.length).toBeGreaterThan(0);
  const folder = folders[0] as HTMLElement;
  expect(file.compareDocumentPosition(folder) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});

test("opened from a link", () => {
  window.location.hash = "#spec/tictactoe/app/play/play.ail.md";
  render(<SpecBrowser />);
  expect(projectButton("Tic-Tac-Toe demo").getAttribute("aria-pressed")).toBe("true");
  expect(fileButton("app/play/play.ail.md").getAttribute("aria-pressed")).toBe("true");
});

test("the language is defined", () => {
  render(<SpecBrowser />);
  const section = document.getElementById("specs");
  expect(section).not.toBeNull();
  if (!section) return;
  const link = within(section).getByRole("link", { name: "the language definition" });
  expect(link.getAttribute("href")).toBe(
    "https://github.com/ffMathy/agentic-intermediate-language/blob/main/docs/language.md",
  );
});

test("following the same link twice", () => {
  window.location.hash = "#spec/tictactoe/app/play/play.ail.md";
  render(
    <>
      <SpecBrowser />
      <a href="#spec/tictactoe/app/play/play.ail.md">Open play</a>
    </>,
  );
  act(() => {
    fireEvent.click(fileButton("tictactoe.ail.md"));
  });
  expect(fileButton("tictactoe.ail.md").getAttribute("aria-pressed")).toBe("true");
  act(() => {
    fireEvent.click(screen.getByRole("link", { name: "Open play" }));
  });
  expect(fileButton("app/play/play.ail.md").getAttribute("aria-pressed")).toBe("true");
});
