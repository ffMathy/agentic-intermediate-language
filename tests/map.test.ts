import { expect, test } from "bun:test";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { mapSection, mapSectionFor, renderMap } from "../src/map.ts";
import { hasSection, upsertSection } from "../src/report.ts";
import { load, tempProject } from "./helpers.ts";

/** The areas fixture, committed, so changes are measured against HEAD. */
function committed() {
  const dir = tempProject("areas");
  const git = (...args: string[]) => Bun.spawnSync(["git", "-c", "user.email=t@t", "-c", "user.name=t", ...args], { cwd: dir });
  git("init", "-q"); git("add", "-A"); git("commit", "-qm", "base");
  return { dir, git };
}
const edit = (dir: string, rel: string, from: string, to: string) =>
  writeFileSync(join(dir, rel), readFileSync(join(dir, rel), "utf8").replace(from, to));
const link = (dir: string) => (file: string) => `https://example.test/${relative(dir, file)}`;

test("a contract change is called out with every node it reaches, each linked", () => {
  const { dir } = committed();
  edit(dir, "lib/price/price.ail.md", "price(1999) => 19", "price(1999) => 19\n      price(0) => 0");
  const m = renderMap(load(dir), "HEAD", { link: link(dir) });
  expect(m).toContain("> **Price's contract changed.** It reaches [AreaA](https://example.test/a/a.ail.md), [AreaB](https://example.test/b/b.ail.md)");
  // The table: its path in the tree and both its users, linked.
  expect(m).toContain("| ✎ | [Lib](https://example.test/lib/lib.ail.md) → [Price](https://example.test/lib/price/price.ail.md) | 3-system | – | [AreaA](https://example.test/a/a.ail.md), [AreaB](https://example.test/b/b.ail.md) |");
});

test("the graph shows a changed node's ancestors, what it uses and who uses it", () => {
  const { dir } = committed();
  edit(dir, "a/a.ail.md", "basketTotal([1999, 100]) => 20", "basketTotal([1999, 100]) => 20\n      basketTotal([]) => 0");
  const m = renderMap(load(dir), "HEAD", { link: null });
  const graph = m.slice(m.indexOf("```mermaid"), m.indexOf("```", m.indexOf("```mermaid") + 3));
  expect(graph).toContain("n_Shop --> n_AreaA");
  expect(graph).toContain("n_AreaA -.-> n_Price");
  expect(graph).toContain("class n_AreaA changed");
  expect(graph).not.toContain("n_AreaB"); // unrelated to the change
  expect(m).toContain("| ✎ | `Shop` → `AreaA` | 3-system | `Price` | – |");
});

test("an edit that only changes the how is not a contract change", () => {
  const { dir } = committed();
  edit(dir, "lib/price/price.ail.md", "      price(1999) => 19", "      price(1999) => 19\n  how\n    decide integer division   because it rounds down");
  const m = renderMap(load(dir), "HEAD", { link: null });
  expect(m).toContain("| ✎ | `Lib` → `Price` |");
  expect(m).not.toContain("contract changed");
});

test("added, moved and removed nodes are told apart", () => {
  const { dir } = committed();
  // Added: a new child of Lib.
  mkdirSync(join(dir, "lib/tax"), { recursive: true });
  writeFileSync(join(dir, "lib/tax/tax.ail.md"), "```ail\nnode Tax : fn   level: 3-system\n  why   One VAT rule.   <- Lib\n  what\n    tax(minor: number) -> number   — a quarter of it\n    examples\n      tax(100) => 25\n```\n");
  edit(dir, "lib/lib.ail.md", "children  Price", "children  Price, Tax");
  // Moved and changed: AreaB into a folder of its own below b/.
  mkdirSync(join(dir, "b/receipt"), { recursive: true });
  renameSync(join(dir, "b/b.ail.md"), join(dir, "b/receipt/receipt.ail.md"));
  edit(dir, "b/receipt/receipt.ail.md", "receiptLine(1999) => \"19 kr\"", "receiptLine(1999) => \"19 kr\"\n      receiptLine(0) => \"0 kr\"");
  const m = renderMap(load(dir), "HEAD", { link: null });
  expect(m).toContain("| ＋ | `Lib` → `Tax` | 3-system |");
  expect(m).toContain("class n_Tax added");
  expect(m).toContain("moved from `b/b.ail.md`");
  // Removed: AreaA, still named by Shop.
  const removed = committed();
  edit(removed.dir, "root.ail.md", "children  AreaA, AreaB", "children  AreaB");
  Bun.spawnSync(["rm", "-r", join(removed.dir, "a")]);
  expect(renderMap(load(removed.dir), "HEAD", { link: null })).toContain("**Removed:** `AreaA` (was `a/a.ail.md`)");
});

test("the graph draws every node, however many the change touches", () => {
  const { dir } = committed();
  const names = Array.from({ length: 90 }, (_, i) => `Part${i}`);
  for (const n of names) {
    mkdirSync(join(dir, `lib/${n.toLowerCase()}`), { recursive: true });
    writeFileSync(join(dir, `lib/${n.toLowerCase()}/${n.toLowerCase()}.ail.md`), `\`\`\`ail\nnode ${n} : fn   level: 3-system\n  why   One part.   <- Lib\n  what\n    part(x: number) -> number   — the same number\n    examples\n      part(1) => 1\n\`\`\`\n`);
  }
  edit(dir, "lib/lib.ail.md", "children  Price", `children  Price, ${names.join(", ")}`);
  const m = renderMap(load(dir), "HEAD", { link: null });
  const graph = m.slice(m.indexOf("```mermaid"), m.indexOf("```", m.indexOf("```mermaid") + 3));
  for (const n of names) expect(graph).toContain(`n_${n}["＋ ${n}`);
  expect(m).not.toContain("too many to draw");
});

test("cutting a long map short keeps the whole graph and cuts only the table", () => {
  const graph = ["```mermaid", "flowchart TD", ...Array.from({ length: 400 }, (_, i) => `  n_Node${i}["Node${i}"]`), "```"].join("\n");
  const table = Array.from({ length: 2000 }, (_, i) => `| ✎ | Node${i} | 3-system | – | – |`).join("\n");
  const s = mapSectionFor("site", `${graph}\n\n${table}`, 5000);
  expect(s).toContain(graph);
  expect(s).toEndWith("_Cut short; `ail show map` has all of it._");
  expect(s).not.toContain("Node1999 |");
});

test("nothing changed says so", () => {
  const { dir } = committed();
  expect(renderMap(load(dir), "HEAD", { link: null })).toBe("No node's meaning changed since `HEAD`.\n");
});

test("the section sits between its markers, before the project's checks", () => {
  const body = upsertSection("What this PR does.", "site", "the checks");
  const both = upsertSection(body, "site", "the map", "map");
  expect(both).toBe("What this PR does.\n\n<!-- ail-map:site -->\nthe map\n<!-- /ail-map:site -->\n\n<!-- ail-checks:site -->\nthe checks\n<!-- /ail-checks:site -->\n");
  const again = upsertSection(both, "site", "a new map", "map");
  expect(hasSection(again, "site", "a new map", "map")).toBe(true);
  expect(hasSection(again, "site", "the checks")).toBe(true);
  expect(again).not.toContain("the map\n");
});

test("a map too long for a description is cut short, and says so", () => {
  const long = Array.from({ length: 2000 }, (_, i) => `| ✎ | Node${i} | 3-system | – | – |`).join("\n");
  const s = mapSectionFor("site", long, 5000);
  expect(s.length).toBeLessThan(5100);
  expect(s).toEndWith("_Cut short; `ail show map` has all of it._");
});

test("without a GitHub origin the section says its nodes are not linked", () => {
  const { dir } = committed();
  edit(dir, "a/a.ail.md", "basketTotal([1999, 100]) => 20", "basketTotal([1999, 100]) => 20\n      basketTotal([]) => 0");
  const s = mapSection(load(dir), "HEAD");
  expect(s).toStartWith("! origin is not on GitHub, so nodes are not linked");
  expect(s).toContain("<!-- ail-map:");
  expect(s).toContain("### AIL node map");
});
