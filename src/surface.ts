// The public surface of hand-written code: the declarations a node built against it may call, without their bodies.
//
// A node compiled from the spec can depend on code nobody generated (an `@existing` node, or one adopted from an
// existing app). Its contract says what it does; its surface says what it is called and takes, which a compiler can't
// guess. This reads that from the files the node's `sources` names, for any language, by keeping each line that
// declares something others can use, and dropping what follows its opening brace or arrow.
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

/** Lines that declare something another file can use, in the languages ail targets and their kin. */
const DECLARES = /^(export\b|public\b|protected\b|internal\b|open\b|pub\b|abstract\b|sealed\b|static\b|partial\b|interface\b|type\b|class\b|record\b|struct\b|enum\b|trait\b|impl\b|def\b|fn\b|func\b|fun\b|module\b|namespace\b|declare\b)/;
/** Declarations private to their file, even where a keyword above starts them. */
const PRIVATE = /^(private|fileprivate)\b/;

const MAX_LINES_PER_FILE = 80;
const MAX_LINES = 240;

/** One declaration as a signature: its line without the body it opens (a trailing `{`, an arrow's expression). */
function signature(line: string): string {
  const indent = line.slice(0, line.length - line.trimStart().length);
  let text = line.trim();
  if (/\{\s*\}$/.test(text)) text = text.replace(/\{\s*\}$/, "");
  else if (text.endsWith("{")) text = text.slice(0, -1);
  else if (/^(def|class)\b.*:$/.test(text)) text = text.slice(0, -1);
  else {
    const arrow = text.indexOf(" => ");
    if (arrow > 0) text = text.slice(0, arrow);
  }
  return indent + text.trimEnd().replace(/;$/, "");
}

/** The signatures declared in one file's text, at most `max` of them. */
export function surfaceOf(code: string, max = MAX_LINES_PER_FILE): string[] {
  const out: string[] = [];
  let inBlockComment = false;
  for (const raw of code.split("\n")) {
    const t = raw.trim();
    if (inBlockComment) { if (t.includes("*/")) inBlockComment = false; continue; }
    if (t.startsWith("/*")) { if (!t.includes("*/")) inBlockComment = true; continue; }
    if (!t || t.startsWith("//") || t.startsWith("#") || t.startsWith("*")) continue;
    if (!DECLARES.test(t) || PRIVATE.test(t)) continue;
    const sig = signature(raw);
    if (sig.trim() && !out.includes(sig)) out.push(sig);
    if (out.length >= max) { out.push(`${raw.slice(0, raw.length - raw.trimStart().length)}… (more)`); break; }
  }
  return out;
}

/** The surface of each file that exists, under a heading with its path; "" when none declares anything. */
export function publicSurface(root: string, files: string[]): string {
  const parts: string[] = [];
  let total = 0;
  for (const f of files) {
    const at = join(root, f);
    if (!existsSync(at) || !statSync(at).isFile() || statSync(at).size > 512_000) continue;
    const lines = surfaceOf(readFileSync(at, "utf8"), Math.min(MAX_LINES_PER_FILE, MAX_LINES - total));
    if (!lines.length) continue;
    parts.push(`// ${f}\n${lines.join("\n")}`);
    total += lines.length;
    if (total >= MAX_LINES) break;
  }
  return parts.join("\n\n");
}
