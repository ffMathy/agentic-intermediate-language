// A node compiled against hand-written code sees that code's public surface: its declarations, without bodies.
import { expect, test } from "bun:test";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { publicSurface, surfaceOf } from "../src/surface.ts";
import { tempProject } from "./helpers.ts";

test("C#: public types and members, without their bodies or private members", () => {
  const cs = `namespace Valafind.Core;

/// <summary>The launcher's state.</summary>
public sealed class LauncherState
{
    private int _count;
    public string Query { get; private set; } = "";
    public IReadOnlyList<Result> Results => _results;
    public void Choose(int index)
    {
        _count++;
    }
    private void Reset() { }
    internal static LauncherState Empty() => new();
}`;
  expect(surfaceOf(cs)).toEqual([
    "namespace Valafind.Core",
    "public sealed class LauncherState",
    "    public string Query { get; private set; } = \"\"",
    "    public IReadOnlyList<Result> Results",
    "    public void Choose(int index)",
    "    internal static LauncherState Empty()",
  ]);
});

test("TypeScript and Python: what a module exports, and its defs", () => {
  expect(surfaceOf(`import x from "y";\nexport function add(a: number, b: { c: number }): number {\n  return a + b.c;\n}\nconst hidden = 1;\nexport const twice = (n: number) => n * 2;\nexport type Move = { at: number };`))
    .toEqual(["export function add(a: number, b: { c: number }): number", "export const twice = (n: number)", "export type Move = { at: number }"]);
  expect(surfaceOf(`class Store:\n    def get(self, key: str) -> str:\n        return ""\n`)).toEqual(["class Store", "    def get(self, key: str) -> str"]);
});

test("the surface of a node's source files, each under its path; files that are missing or declare nothing are left out", () => {
  const dir = tempProject();
  mkdirSync(join(dir, "src"), { recursive: true });
  writeFileSync(join(dir, "src/a.ts"), "export function a(): void {}\n");
  writeFileSync(join(dir, "src/b.ts"), "const b = 1;\n");
  expect(publicSurface(dir, ["src/a.ts", "src/b.ts", "src/gone.ts"])).toBe("// src/a.ts\nexport function a(): void");
});
