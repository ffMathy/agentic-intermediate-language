import type { CSSProperties, ReactNode } from "react";
import { Stack } from "../stack/stack";

/** "lines: list of text, label: text, edge?: token name, highlight?: list of text, caption?: text" */
export type CodeBlockProps = {
  lines: string[];
  label: string;
  edge?: string;
  highlight?: string[];
  caption?: string;
};

function tokenVar(token: string): string {
  return `var(--${token.split(".").join("-")})`;
}

const markStyle: CSSProperties = {
  background: "var(--color-thread-soft)",
  color: "var(--color-thread)",
  borderBottom: "1px solid var(--color-thread)",
  padding: "0 2px",
  borderRadius: "2px",
};

const headStyle: CSSProperties = {
  wordBreak: "break-all",
};

function lineStyle(spaces: number): CSSProperties {
  return {
    display: "block",
    paddingLeft: `${spaces + 4}ch`,
    textIndent: `-${spaces + 4}ch`,
  };
}

function findMarks(line: string, phrases: string[]): Array<[number, number]> {
  const marks: Array<[number, number]> = [];
  let i = 0;
  while (i < line.length) {
    const phrase = phrases.find((p) => p.length > 0 && line.startsWith(p, i));
    if (phrase === undefined) {
      i += 1;
    } else {
      marks.push([i, i + phrase.length]);
      i += phrase.length;
    }
  }
  return marks;
}

function renderPiece(
  line: string,
  start: number,
  end: number,
  marks: Array<[number, number]>,
): ReactNode[] {
  const nodes: ReactNode[] = [];
  let pos = start;
  for (const [s, e] of marks) {
    if (s < start || e > end) {
      continue;
    }
    if (s > pos) {
      nodes.push(line.slice(pos, s));
    }
    nodes.push(
      <mark key={s} style={markStyle}>
        {line.slice(s, e)}
      </mark>,
    );
    pos = e;
  }
  if (pos < end) {
    nodes.push(line.slice(pos, end));
  }
  return nodes;
}

function renderLine(line: string, index: number, phrases: string[]): ReactNode {
  if (line === "") {
    return (
      <span key={index} style={lineStyle(0)}>
        {" "}
      </span>
    );
  }
  let spaces = 0;
  while (spaces < line.length && line[spaces] === " ") {
    spaces += 1;
  }
  let headEnd = spaces;
  while (headEnd < line.length && line[headEnd] !== " ") {
    headEnd += 1;
  }
  const marks = findMarks(line, phrases);
  let changed = true;
  while (changed) {
    changed = false;
    for (const [s, e] of marks) {
      if (s < headEnd && e > headEnd) {
        headEnd = e;
        changed = true;
      }
    }
  }
  return (
    <span key={index} style={lineStyle(spaces)}>
      <span style={headStyle}>{renderPiece(line, 0, headEnd, marks)}</span>
      {renderPiece(line, headEnd, line.length, marks)}
    </span>
  );
}

/** "shows the given lines exactly, one per line, keeping every space; an empty line stays an empty line" */
export function CodeBlock({ lines, label, edge, highlight, caption }: CodeBlockProps) {
  const phrases = highlight ?? [];
  const preStyle: CSSProperties = {
    background: "var(--color-code)",
    color: "var(--color-code-text)",
    fontFamily: "var(--font-mono)",
    fontSize: "var(--font-code)",
    lineHeight: 1.6,
    padding: "clamp(12px, 3vw, 16px)",
    borderRadius: "var(--radius-md)",
    margin: 0,
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere",
    ...(edge !== undefined ? { borderLeft: `4px solid ${tokenVar(edge)}` } : {}),
  };
  const captionStyle: CSSProperties = {
    fontFamily: "var(--font-mono)",
    fontSize: "var(--font-tiny)",
    color: "var(--color-text-muted)",
    overflowWrap: "anywhere",
  };
  return (
    <Stack dir="v" gap="space.2" align="stretch">
      <pre role="region" aria-label={label} style={preStyle}>
        {lines.map((line, index) => renderLine(line, index, phrases))}
      </pre>
      {caption !== undefined ? <div style={captionStyle}>{caption}</div> : null}
    </Stack>
  );
}
