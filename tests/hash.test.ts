import { expect, test } from "bun:test";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { canonicalNode, compileHash } from "../src/hash.ts";
import { parseFile } from "../src/parse.ts";
import { load, tempProject } from "./helpers.ts";

const node = (src: string) => parseFile("x", "```ail\n" + src + "\n```").nodes[0]!;

test("cosmetic edits do not change the canonical form", () => {
  const a = node('node A : fn   level: 3-system\n  why   x  y\n  what\n    f(1) => 2   ; a comment\n  how\n    decide z');
  const b = node('node A : fn level: 3-system\n\n  how\n      decide z\n  what\n      f(1) => 2\n  why x y   ; other comment');
  expect(canonicalNode(a)).toBe(canonicalNode(b));
});

test("whitespace inside string literals is significant", () => {
  expect(canonicalNode(node('node A : fn\n  copy  k "a  b"'))).not.toBe(canonicalNode(node('node A : fn\n  copy  k "a b"')));
});

test("a dependency's how is encapsulated; its what is not", () => {
  const dir = tempProject();
  const before = compileHash(load(dir), load(dir).nodes.get("Pick")!);

  const add = join(dir, "add/add.ail.md");
  writeFileSync(add, readFileSync(add, "utf8").replace("rejected a lookup table because it is silly", "rejected a table because it is slow"));
  expect(compileHash(load(dir), load(dir).nodes.get("Pick")!)).toBe(before);

  writeFileSync(add, readFileSync(add, "utf8").replace("add(-1, 1) => 0", "add(-1, 1) => 0\n      add(2, 2) => 4"));
  expect(compileHash(load(dir), load(dir).nodes.get("Pick")!)).not.toBe(before);
});

test("settings about the checks change no node's compile hash", () => {
  const dir = tempProject("areas");
  const before = load(dir);
  const root = join(dir, "root.ail.md");
  writeFileSync(root, readFileSync(root, "utf8").replace(/target\n/, "target\n  checks.harness  a harness that runs the app\n"));
  const after = load(dir);
  expect(after.target?.settings["checks.harness"]).toBe("a harness that runs the app");
  for (const n of before.ordered) expect(compileHash(after, after.nodes.get(n.name)!)).toBe(compileHash(before, n));
  writeFileSync(root, readFileSync(root, "utf8").replace(/target\n/, "target\n  naming  camelCase\n"));
  expect(compileHash(load(dir), load(dir).nodes.get("Price")!)).not.toBe(compileHash(before, before.nodes.get("Price")!));
});

test("the reasons for a node's decisions and its level are intent: changing them rebuilds and rechecks nothing", async () => {
  const { checkSpecHash, intentHash, oracleHash, specHash, withoutReasons } = await import("../src/hash.ts");
  const dir = tempProject();
  const before = load(dir);
  const n0 = before.nodes.get("Add")!;
  const add = join(dir, "add/add.ail.md");
  writeFileSync(add, readFileSync(add, "utf8")
    .replace("level: 3-system", "level: 2-experience")
    .replace("rejected a lookup table because it is silly", "rejected a lookup table because it would need\n        a row for every pair, which is no table at all"));
  const after = load(dir);
  const n1 = after.nodes.get("Add")!;
  expect(n1.level).not.toBe(n0.level);
  for (const h of [compileHash, specHash, checkSpecHash, oracleHash]) expect(h(after, n1)).toBe(h(before, n0));
  // A build says the intent changed, as for a `why`.
  expect(intentHash(after, n1)).not.toBe(intentHash(before, n0));
  // What a decision does still counts.
  writeFileSync(add, readFileSync(add, "utf8").replace("rejected a lookup table", "rejected a loop"));
  expect(compileHash(load(dir), load(dir).nodes.get("Add")!)).not.toBe(compileHash(before, n0));
  expect(withoutReasons("how\n  decide x\n    because y\n      and z\n    rejected w because v\n  decide u")).toBe("how\n  decide x\n    rejected w\n  decide u");
});
