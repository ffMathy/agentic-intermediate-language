// `ail show pr <n>` writes the map and the checks into a pull request's description, between their markers.
import { expect, test } from "bun:test";
import { placeSections } from "../src/pr.ts";

const map = "<!-- ail-map:. -->\n### AIL node map\nnew map\n<!-- /ail-map:. -->";
const checks = "<!-- ail-checks:. -->\n### AIL checks\n✅ new\n<!-- /ail-checks:. -->";

test("each section replaces its old block, and the rest of the description stays", () => {
  const body = "Why this change.\n\n<!-- ail-map:. -->\nold map\n<!-- /ail-map:. -->\n\n<!-- ail-checks:. -->\n❌ old\n<!-- /ail-checks:. -->\n\nSigned.";
  expect(placeSections(body, ".", { map, checks })).toBe(`Why this change.\n\n${map}\n\n${checks}\n\nSigned.`);
});

test("missing blocks are added at the end, the map first; a map is put before checks that are there", () => {
  expect(placeSections("Why.", ".", { map, checks })).toBe(`Why.\n\n${map}\n\n${checks}\n`);
  expect(placeSections(`Why.\n\n${checks}`, ".", { map, checks })).toBe(`Why.\n\n${map}\n\n${checks}`);
  // Another project's blocks are left alone.
  const other = "<!-- ail-checks:site -->\nx\n<!-- /ail-checks:site -->";
  expect(placeSections(other, ".", { map, checks })).toContain(other);
});
