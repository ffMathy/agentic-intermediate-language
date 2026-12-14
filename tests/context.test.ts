import { expect, test } from "bun:test";
import { buildContext } from "../src/context.ts";
import { loadProject } from "../src/project.ts";
import { KATA } from "./helpers.ts";

const p = loadProject(KATA);
const ctx = (name: string) => buildContext(p, p.nodes.get(name)!);

test("context contains the node, its why chain and its dependencies' contracts", () => {
  const c = ctx("GameReducer");
  expect(c).toContain("node GameReducer : fn");
  expect(c).toContain("- TicTacToe: A quick, familiar game");
  expect(c).toContain("### Rules — built at src/gen/engine/rules/rules.ts, so import from \"../rules/rules\"");
  expect(c).toContain("evaluate(board: Board) -> Status");
});

test("encapsulation: a dependency's how never leaks into a dependant's context", () => {
  const c = ctx("PlayAGame");
  expect(c).toContain("choose(board: Board, me: Mark = \"O\") -> number");
  expect(c).not.toContain("full minimax");
  expect(c).not.toContain("alpha-beta");
});

test("unrelated nodes are not in the context", () => {
  const c = ctx("Rules");
  expect(c).not.toContain("node ComputerPlayer");
  expect(c).not.toContain("node BoardView");
});

test("the target and the tokens come from the project's own spec", () => {
  const c = ctx("Rules");
  expect(c).toContain("## Target (the project's conventions — normative)");
  expect(c).not.toContain("golden");
});

test("of what the project shares, a node sees only what it uses: so changing the rest rebuilds nothing", () => {
  const view = ctx("BoardView"), rules = ctx("Rules");
  // Tokens: by name, since code reaches them as CSS variables; only those the node names.
  expect(view).toContain("color.player.x");
  expect(view).not.toContain(p.tokens["color.player.x"]!);
  expect(view).not.toContain("color.action.text");
  expect(view).toContain("tokens-css");
  expect(rules).not.toContain("## Design tokens");
  expect(rules).not.toContain("tokens-css");
  // Where every kind of node goes, and which paths are generated, are not conventions of its code.
  expect(rules).not.toContain("path.view");
  expect(rules).not.toContain("- generated:");
  // Terms: those its spec (or a contract it sees) uses.
  expect(ctx("ComputerPlayer")).toContain("- computer:");
  expect(ctx("Button")).not.toContain("## Glossary");
});

test("context is deterministic", () => {
  expect(ctx("BoardView")).toBe(buildContext(loadProject(KATA), loadProject(KATA).nodes.get("BoardView")!));
});

test("a dependency written by hand shows its public surface, from the files its sources names; a generated one doesn't", async () => {
  const { mkdirSync, readFileSync, writeFileSync } = await import("node:fs");
  const { join } = await import("node:path");
  const { tempProject, load } = await import("./helpers.ts");
  const dir = tempProject();
  const add = join(dir, "add/add.ail.md");
  writeFileSync(add, readFileSync(add, "utf8").replace("node Add : fn   level: 3-system", "node Add : fn   level: 3-system   @existing").replace("```\n", "  sources\n    src/legacy/add.ts\n```\n"));
  mkdirSync(join(dir, "src/legacy"), { recursive: true });
  writeFileSync(join(dir, "src/legacy/add.ts"), "export function addNumbers(a: number, b: number): number {\n  return a + b; // the body stays hidden\n}\n");
  const q = load(dir);
  const c = buildContext(q, q.nodes.get("Pick")!);
  expect(c).toContain("Its code is written by hand; its public surface");
  expect(c).toContain("// src/legacy/add.ts\nexport function addNumbers(a: number, b: number): number");
  expect(c).not.toContain("the body stays hidden");
  expect(ctx("GameReducer")).not.toContain("public surface");
});
