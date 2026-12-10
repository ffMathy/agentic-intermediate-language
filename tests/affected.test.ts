// Only what a change affects is checked, and shown, on a pull request.
import { expect, test } from "bun:test";
import { appendFileSync, cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { affectedNodes, formatAffected, sourceFiles } from "../src/affected.ts";
import { loadProject } from "../src/project.ts";
import { KATA, withLegacyRules } from "./helpers.ts";

/** The kata (without its dependencies) in a fresh git repository, at one commit. */
function repo(setup?: (dir: string) => void): string {
  const dir = mkdtempSync(join(tmpdir(), "ail-affected-"));
  cpSync(KATA, dir, { recursive: true, filter: (f) => !f.includes("node_modules") && !f.includes("/.ail") });
  setup?.(dir);
  const git = (...a: string[]) => Bun.spawnSync(["git", ...a], { cwd: dir, stdout: "pipe", stderr: "pipe" });
  git("init", "-q");
  git("add", "-A");
  git("-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "base");
  return dir;
}

test("nothing changed: nothing to check", () => {
  const dir = repo();
  const a = affectedNodes(loadProject(dir), "HEAD");
  expect(a.nodes).toEqual([]);
  expect(formatAffected(a)).toContain("none needed");
});

test("a node's check changed: that node, and the nodes an agent performs in the app that reach it; not the others that use it", () => {
  const dir = repo();
  appendFileSync(join(dir, "checks/engine/computer-player/computer-player.test.ts"), "\n// a new case\n");
  const a = affectedNodes(loadProject(dir), "HEAD");
  // App, PlayAGame and WatchADemo are performed in the running app, which plays with ComputerPlayer.
  expect(a.nodes).toEqual(["App", "PlayAGame", "WatchADemo", "ComputerPlayer"]);
  expect(a.everything).toBeUndefined();
});

test("a node's contract changed: it and the nodes that use it, not those above them", () => {
  const dir = repo();
  const spec = join(dir, "ail/engine/rules/rules.ail.md");
  writeFileSync(spec, readFileSync(spec, "utf8").replace("otherwise → playing", "otherwise → playing, always"));
  expect(affectedNodes(loadProject(dir), "HEAD").nodes).toEqual(["App", "PlayAGame", "WatchADemo", "Rules", "GameReducer", "ComputerPlayer"]);
});

test("a why changed: nothing is affected", () => {
  const dir = repo();
  const spec = join(dir, "ail/engine/rules/rules.ail.md");
  writeFileSync(spec, readFileSync(spec, "utf8").replace("The one definition of a win and a draw.", "The one definition of a win, and of a draw."));
  expect(affectedNodes(loadProject(dir), "HEAD").nodes).toEqual([]);
});

test("the root changed: only what it says, not everything", () => {
  const dir = repo();
  const root = join(dir, "ail/tictactoe.ail.md");
  expect(readFileSync(root, "utf8")).toMatch(/color\.player\.x=#[0-9a-fA-F]+/);
  writeFileSync(root, readFileSync(root, "utf8").replace("A quick, familiar game", "A quick and familiar game").replace(/color\.player\.x=#[0-9a-fA-F]+/, "color.player.x=#000001"));
  const a = affectedNodes(loadProject(dir), "HEAD");
  expect(a.everything).toBeUndefined();
  expect(a.nodes).toEqual(["App", "PlayAGame", "WatchADemo", "BoardView", "StatusLine"]);
});

test("a glossary term changed: the nodes that use it", () => {
  const dir = repo();
  const root = join(dir, "ail/tictactoe.ail.md");
  writeFileSync(root, readFileSync(root, "utf8").replace('plain "the built-in opponent, which always plays O"', 'plain "the opponent built in, which always plays O"'));
  const p = loadProject(dir);
  const a = affectedNodes(p, "HEAD");
  expect(a.nodes.length).toBeGreaterThan(0);
  expect(a.nodes.length).toBeLessThan(p.ordered.length);
  expect(a.nodes).not.toContain("Button");
});

test("a node's generated code changed: it is affected", () => {
  const dir = repo();
  appendFileSync(join(dir, "src/gen/engine/rules/rules.ts"), "\n");
  expect(affectedNodes(loadProject(dir), "HEAD").nodes).toContain("Rules");
});

test("the lock changing on its own affects nothing: a build writes it", () => {
  const dir = repo();
  writeFileSync(join(dir, "ail.lock.json"), readFileSync(join(dir, "ail.lock.json"), "utf8") + "\n");
  expect(affectedNodes(loadProject(dir), "HEAD").nodes).toEqual([]);
});

test("a change no one node owns affects everything, and says which", () => {
  const dir = repo();
  appendFileSync(join(dir, "index.html"), "\n<!-- x -->\n");
  const p = loadProject(dir);
  const a = affectedNodes(p, "HEAD");
  expect(a.nodes.length).toBe(p.ordered.length);
  expect(a.everything).toEqual(["index.html"]);
  expect(formatAffected(a)).toContain("index.html");
});

test("code a node's sources names changed: that node and what uses it, not everything", () => {
  const dir = repo(withLegacyRules);
  appendFileSync(join(dir, "legacy/engine/lines.js"), "export const M = 3;\n");
  const a = affectedNodes(loadProject(dir), "HEAD");
  expect(a.everything).toBeUndefined();
  expect(a.nodes).toContain("Rules");
  expect(a.nodes).not.toContain("Button");
});

test("code no node's sources names still affects everything", () => {
  const dir = repo(withLegacyRules);
  writeFileSync(join(dir, "legacy/engine/other.js"), "export {};\n");
  expect(affectedNodes(loadProject(dir), "HEAD").everything).toEqual(["legacy/engine/other.js"]);
});

test("the project's documentation affects nothing", () => {
  const dir = repo();
  appendFileSync(join(dir, "README.md"), "\nMore words.\n");
  writeFileSync(join(dir, "CHANGELOG.md"), "# Changes\n");
  expect(affectedNodes(loadProject(dir), "HEAD").nodes).toEqual([]);
});

test("sources names files by path, and bare names after a path by that path's folder", () => {
  const dir = repo(withLegacyRules);
  const rules = loadProject(dir).nodes.get("Rules")!;
  expect(sourceFiles(rules)).toEqual(expect.arrayContaining(["legacy/engine/rules.js", "legacy/engine/lines.js"]));
  expect(sourceFiles(rules).some((f) => f.includes("interview"))).toBe(false);
});
