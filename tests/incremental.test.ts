// A change rebuilds only what it reaches: a node is built with only the parts of the shared spec it uses, a `why` is
// intent and rebuilds nothing, a lock from an earlier ail stands, and a rebuild may edit the code it has.
import { expect, test } from "bun:test";
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { compile } from "../src/compile.ts";
import { compileHash, legacyCompileHash } from "../src/hash.ts";
import { termsIn, tokensIn } from "../src/inputs.ts";
import { readLock, writeLock } from "../src/lock.ts";
import { unjudged } from "../src/look.ts";
import { intentChanged, plan, upgradeLock } from "../src/plan.ts";
import { loadProject, type Project } from "../src/project.ts";
import type { CompletionRequest, Provider } from "../src/providers/index.ts";
import { staleShots } from "../src/shots.ts";
import { KATA, load, reply, tempProject } from "./helpers.ts";

const ADD = "src/gen/add/add.ts";
const PICK = "src/gen/pick/pick.ts";
const goodAdd = `/** add(a, b) */\nexport function add(a: number, b: number): number {\n  return a + b;\n}`;
const goodPick = `/** pick(xs) */\nexport function pick(xs: number[]): number {\n  return xs.indexOf(Math.max(...xs));\n}`;

/** The kata's spec in a temp folder, to edit. */
function kata(): string {
  const dir = mkdtempSync(join(tmpdir(), "ail-incremental-"));
  cpSync(KATA, dir, { recursive: true, filter: (f) => !f.includes("node_modules") && !f.includes("/.ail") });
  return dir;
}
const edit = (file: string, from: string | RegExp, to: string) => {
  const text = readFileSync(file, "utf8");
  const next = text.replace(from, to);
  if (next === text) throw new Error(`no ${from} in ${file}`);
  writeFileSync(file, next);
};
const hashes = (p: Project) => new Map(p.ordered.map((n) => [n.name, compileHash(p, n)]));
const rebuilt = (a: Map<string, string>, b: Map<string, string>) => [...a].filter(([k, v]) => b.get(k) !== v).map(([k]) => k).sort();

/** A provider that answers from a list per node, and keeps every prompt it was sent. */
function recording(answers: Record<string, string[]>): Provider & { prompts: Record<string, string[]> } {
  const prompts: Record<string, string[]> = {};
  return {
    id: "recording", prompts,
    async complete(req: CompletionRequest) {
      const node = req.meta?.node ?? "";
      (prompts[node] ??= []).push(req.prompt);
      const list = answers[node] ?? [];
      return list[Math.min(prompts[node]!.length - 1, list.length - 1)]!;
    },
  };
}

test("a node names tokens by full name or by family, and terms by their words, plurals included", () => {
  const tokens = { "color.surface": "#fff", "color.surface.raised": "#eee", "color.player.x": "#00f", "color.player.o": "#f00" };
  expect(tokensIn("background color.surface.raised", tokens)).toEqual(["color.surface.raised"]);
  expect(tokensIn("its mark in color.player", tokens)).toEqual(["color.player.x", "color.player.o"]);
  const glossary = [
    { term: "mark", plain: "an X or an O", formal: "Mark", line: 1 },
    { term: "game over", plain: "someone won, or a draw", formal: "", line: 2 },
    { term: "draw", plain: "a full board", formal: "", line: 3 },
    { term: "turn", plain: "whose go", formal: "", line: 4 },
  ];
  // "Game  over" across a run of spaces; "draw" through the definition of "game over".
  expect(termsIn("Three Marks, then Game  over", glossary).map((t) => t.term)).toEqual(["mark", "game over", "draw"]);
  expect(termsIn("returns a value", glossary)).toEqual([]);
});

test("a token's new value rebuilds nothing: code reaches tokens by name", () => {
  const dir = kata();
  const before = hashes(loadProject(dir));
  edit(join(dir, "ail/tictactoe.ail.md"), "color.player.x=#2563eb", "color.player.x=#1d4ed8");
  expect(rebuilt(before, hashes(loadProject(dir)))).toEqual([]);
});

test("a new token, or a renamed one, rebuilds only the nodes that name it", () => {
  const dir = kata();
  const before = hashes(loadProject(dir));
  edit(join(dir, "ail/tictactoe.ail.md"), "color.focus=#2563eb", "color.focus=#2563eb  color.brand=#000000");
  expect(rebuilt(before, hashes(loadProject(dir)))).toEqual([]);
  edit(join(dir, "ail/ui/button/button.ail.md"), "background color.action,", "background color.brand,");
  expect(rebuilt(before, hashes(loadProject(dir)))).toEqual(["Button"]);
});

test("a glossary term rebuilds only the nodes whose spec (or the contracts they see) uses it", () => {
  const dir = kata();
  const p = loadProject(dir);
  const before = hashes(p);
  edit(join(dir, "ail/tictactoe.ail.md"), 'plain "the built-in opponent, which always plays O"', 'plain "the opponent built in, which always plays O"');
  const changed = rebuilt(before, hashes(loadProject(dir)));
  expect(changed).toContain("ComputerPlayer");
  expect(changed).not.toContain("Button");
  expect(changed.length).toBeLessThan(p.ordered.length);
});

test("a why is intent: changing one rebuilds nothing, and a build says once which nodes it was not rebuilt for", async () => {
  const dir = tempProject();
  await compile(load(dir), [], { provider: recording({ Add: [reply(ADD, goodAdd)], Pick: [reply(PICK, goodPick)] }) });
  const before = hashes(load(dir));
  edit(join(dir, "mini.ail.md"), "People need to work with numbers.", "People need to do sums.");
  edit(join(dir, "pick/pick.ail.md"), "Choose the biggest item.", "Choose the largest item.");
  expect(rebuilt(before, hashes(load(dir)))).toEqual([]);
  expect(plan(load(dir)).every((e) => e.status === "fresh")).toBe(true);
  expect(intentChanged(load(dir))).toEqual(["Add", "Pick"]);
  expect(intentChanged(load(dir))).toEqual([]);
});

test("settings that aren't conventions of a node's code rebuild nothing; a convention rebuilds every node", () => {
  const dir = tempProject();
  const before = hashes(load(dir));
  edit(join(dir, "mini.ail.md"), "generated  src/gen/**", "generated  src/gen/**, src/glue/**");
  edit(join(dir, "mini.ail.md"), "path.view  src/gen/{dir}/{kebab}.tsx", "path.view  src/views/{dir}/{kebab}.tsx");
  expect(rebuilt(before, hashes(load(dir)))).toEqual([]);
  edit(join(dir, "mini.ail.md"), "named exports only", "named exports only, no default export");
  expect(rebuilt(before, hashes(load(dir)))).toEqual(["Add", "Calc", "Pick"]);
});

test("a lock from an earlier ail stands: its builds stay fresh, and their entries, screenshots and look verdicts take the new keys", () => {
  const dir = kata();
  // The kata's lock is in step with its spec; make it one an earlier ail wrote.
  const p = loadProject(dir);
  const lock = readLock(p);
  for (const [name, e] of Object.entries(lock.nodes)) {
    const n = p.nodes.get(name)!;
    const old = legacyCompileHash(p, n);
    if (e.shots === e.hash) e.shots = old;
    if (e.look === e.hash) e.look = old;
    e.hash = old;
    delete e.intent; delete e.conventions;
  }
  writeLock(p, lock);
  expect(plan(loadProject(dir)).every((e) => e.status === "fresh")).toBe(true);
  const upgraded = upgradeLock(loadProject(dir));
  expect(upgraded.length).toBe(Object.keys(lock.nodes).length);
  const q = loadProject(dir);
  expect(plan(q).filter((e) => e.reason)).toEqual([]);
  expect(staleShots(q)).toEqual([]);
  expect(unjudged(q)).toEqual([]);
  for (const e of Object.values(readLock(q).nodes)) expect(e.intent && e.conventions).toBeTruthy();
  expect(upgradeLock(q)).toEqual([]);
});

test("with recompile: edit, a node rebuilt for a change of its spec is given its current code to change", async () => {
  const dir = tempProject();
  writeFileSync(join(dir, "ail.config.json"), JSON.stringify({ recompile: "edit" }));
  await compile(load(dir), [], { provider: recording({ Add: [reply(ADD, goodAdd)], Pick: [reply(PICK, goodPick)] }) });
  edit(join(dir, "pick/pick.ail.md"), "pick([1, 5, 2]) => 1", "pick([1, 5, 2]) => 1\n      pick([7]) => 0");
  const again = recording({ Pick: [reply(PICK, goodPick)] });
  const out = await compile(load(dir), [], { provider: again });
  expect(out.map((o) => [o.node, o.status])).toEqual([["Add", "fresh"], ["Pick", "compiled"]]);
  expect(again.prompts.Pick![0]).toContain("## The current code");
  expect(again.prompts.Pick![0]).toContain("return xs.indexOf(Math.max(...xs));");
  expect(again.prompts.Pick![0]).toContain("Update Pick's current code");

  // --force, or a new convention, writes it anew.
  edit(join(dir, "pick/pick.ail.md"), "pick([7]) => 0", "pick([7]) => 0\n      pick([1, 2]) => 1");
  const forced = recording({ Add: [reply(ADD, goodAdd)], Pick: [reply(PICK, goodPick)] });
  await compile(load(dir), ["Pick"], { provider: forced, force: true });
  expect(forced.prompts.Pick![0]).not.toContain("## The current code");
  edit(join(dir, "mini.ail.md"), "named exports only", "named exports only, no default export");
  const anew = recording({ Add: [reply(ADD, goodAdd)], Pick: [reply(PICK, goodPick)] });
  await compile(load(dir), [], { provider: anew });
  expect(anew.prompts.Pick![0]).not.toContain("## The current code");
});

test("without recompile: edit, a rebuild writes the code anew", async () => {
  const dir = tempProject();
  await compile(load(dir), [], { provider: recording({ Add: [reply(ADD, goodAdd)], Pick: [reply(PICK, goodPick)] }) });
  edit(join(dir, "pick/pick.ail.md"), "pick([1, 5, 2]) => 1", "pick([1, 5, 2]) => 1\n      pick([7]) => 0");
  const again = recording({ Pick: [reply(PICK, goodPick)] });
  await compile(load(dir), [], { provider: again });
  expect(again.prompts.Pick![0]).not.toContain("## The current code");
});
