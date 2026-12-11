import { expect, test } from "bun:test";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterCaptions, lastAction, shownWidth } from "../src/captions.ts";
import { slugOf } from "../src/shots.ts";

test("each screen is captioned with what happened before it, not the action that came next", () => {
  const steps = [
    { action: "click “Pay”" },
    { action: "0.5 s after click “Pay”", watched: true },
    { action: "type “Ada” into “Name”" },
    { action: "press Enter" },
  ];
  expect(afterCaptions(steps)).toEqual(["at the start", "👁 watched, 0.5 s after click “Pay”", "after: click “Pay”", "after: type “Ada” into “Name”"]);
  expect(lastAction(steps)).toBe("press Enter");
  expect(lastAction([])).toBeNull();
});

test("a screenshot is shown at half its own width", () => {
  const dir = mkdtempSync(join(tmpdir(), "ail-width-"));
  const png = Buffer.alloc(24);
  png.write("\x89PNG\r\n\x1a\n", 0, "latin1");
  png.writeUInt32BE(1024, 16); png.writeUInt32BE(768, 20);
  writeFileSync(join(dir, "s.png"), png);
  expect(shownWidth(join(dir, "s.png"))).toBe(512);
  expect(shownWidth(join(dir, "missing.png"))).toBe(512);
});

test("a scenario's folder name is short, so links to it stay short", () => {
  const s = slugOf("hidden folders, installed packages and version control are skipped everywhere");
  expect(s.length).toBeLessThanOrEqual(40);
  expect(s).not.toEndWith("-");
});
