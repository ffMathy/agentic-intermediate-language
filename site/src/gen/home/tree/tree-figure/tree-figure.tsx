import type { CSSProperties } from "react";

type Level = "product" | "experience" | "system";

type Box = {
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontSize: number;
  level: Level;
};

type Segment = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
};

type OutlineRow = {
  name: string;
  x: number;
  level: Level;
  parent: number | null;
};

const label =
  "The Tic-Tac-Toe spec as a tree: every node, with the path from TicTacToe through Engine down to ComputerPlayer highlighted";

const levelFill: Record<Level, string> = {
  product: "var(--color-level-product)",
  experience: "var(--color-level-experience)",
  system: "var(--color-level-system)",
};

const wideBoxes: Box[] = [
  { name: "TicTacToe", x: 380, y: 10, width: 200, height: 44, fontSize: 16, level: "product" },
  { name: "App", x: 10, y: 100, width: 220, height: 44, fontSize: 15, level: "experience" },
  { name: "BoardKit", x: 250, y: 100, width: 220, height: 44, fontSize: 15, level: "experience" },
  { name: "Engine", x: 490, y: 100, width: 220, height: 44, fontSize: 15, level: "system" },
  { name: "UiKit", x: 730, y: 100, width: 220, height: 44, fontSize: 15, level: "experience" },
  { name: "PlayAGame", x: 42, y: 166, width: 188, height: 38, fontSize: 13, level: "experience" },
  { name: "NewGameButton", x: 74, y: 214, width: 156, height: 38, fontSize: 13, level: "experience" },
  { name: "ChooseOpponent", x: 74, y: 262, width: 156, height: 38, fontSize: 13, level: "experience" },
  { name: "WatchADemo", x: 42, y: 310, width: 188, height: 38, fontSize: 13, level: "experience" },
  { name: "BoardView", x: 282, y: 166, width: 188, height: 38, fontSize: 13, level: "experience" },
  { name: "StatusLine", x: 282, y: 214, width: 188, height: 38, fontSize: 13, level: "experience" },
  { name: "GameState", x: 522, y: 166, width: 188, height: 38, fontSize: 13, level: "system" },
  { name: "Rules", x: 522, y: 214, width: 188, height: 38, fontSize: 13, level: "system" },
  { name: "GameReducer", x: 522, y: 262, width: 188, height: 38, fontSize: 13, level: "system" },
  { name: "ComputerPlayer", x: 522, y: 310, width: 188, height: 38, fontSize: 13, level: "system" },
  { name: "Stack", x: 762, y: 166, width: 188, height: 38, fontSize: 13, level: "experience" },
  { name: "Text", x: 762, y: 214, width: 188, height: 38, fontSize: 13, level: "experience" },
  { name: "Button", x: 762, y: 262, width: 188, height: 38, fontSize: 13, level: "experience" },
  { name: "Segmented", x: 762, y: 310, width: 188, height: 38, fontSize: 13, level: "experience" },
];

const wideLines: Segment[] = [
  { x1: 480, y1: 54, x2: 120, y2: 100 },
  { x1: 480, y1: 54, x2: 360, y2: 100 },
  { x1: 480, y1: 54, x2: 840, y2: 100 },
  { x1: 26, y1: 144, x2: 26, y2: 329 },
  { x1: 26, y1: 185, x2: 42, y2: 185 },
  { x1: 26, y1: 329, x2: 42, y2: 329 },
  { x1: 58, y1: 204, x2: 58, y2: 281 },
  { x1: 58, y1: 233, x2: 74, y2: 233 },
  { x1: 58, y1: 281, x2: 74, y2: 281 },
  { x1: 266, y1: 144, x2: 266, y2: 233 },
  { x1: 266, y1: 185, x2: 282, y2: 185 },
  { x1: 266, y1: 233, x2: 282, y2: 233 },
  { x1: 506, y1: 185, x2: 522, y2: 185 },
  { x1: 506, y1: 233, x2: 522, y2: 233 },
  { x1: 506, y1: 281, x2: 522, y2: 281 },
  { x1: 746, y1: 144, x2: 746, y2: 329 },
  { x1: 746, y1: 185, x2: 762, y2: 185 },
  { x1: 746, y1: 233, x2: 762, y2: 233 },
  { x1: 746, y1: 281, x2: 762, y2: 281 },
  { x1: 746, y1: 329, x2: 762, y2: 329 },
];

const wideThread: Segment[] = [
  { x1: 480, y1: 54, x2: 600, y2: 100 },
  { x1: 506, y1: 144, x2: 506, y2: 329 },
  { x1: 506, y1: 329, x2: 522, y2: 329 },
];

const outlineRows: OutlineRow[] = [
  { name: "TicTacToe", x: 4, level: "product", parent: null },
  { name: "App", x: 28, level: "experience", parent: 0 },
  { name: "PlayAGame", x: 52, level: "experience", parent: 1 },
  { name: "NewGameButton", x: 76, level: "experience", parent: 2 },
  { name: "ChooseOpponent", x: 76, level: "experience", parent: 2 },
  { name: "WatchADemo", x: 52, level: "experience", parent: 1 },
  { name: "BoardKit", x: 28, level: "experience", parent: 0 },
  { name: "BoardView", x: 52, level: "experience", parent: 6 },
  { name: "StatusLine", x: 52, level: "experience", parent: 6 },
  { name: "Engine", x: 28, level: "system", parent: 0 },
  { name: "GameState", x: 52, level: "system", parent: 9 },
  { name: "Rules", x: 52, level: "system", parent: 9 },
  { name: "GameReducer", x: 52, level: "system", parent: 9 },
  { name: "ComputerPlayer", x: 52, level: "system", parent: 9 },
  { name: "UiKit", x: 28, level: "experience", parent: 0 },
  { name: "Stack", x: 52, level: "experience", parent: 14 },
  { name: "Text", x: 52, level: "experience", parent: 14 },
  { name: "Button", x: 52, level: "experience", parent: 14 },
  { name: "Segmented", x: 52, level: "experience", parent: 14 },
];

const rowY = (i: number): number => 4 + 28 * i;

const outlineLines: Segment[] = outlineRows.flatMap((row, i) => {
  if (row.parent === null) {
    return [];
  }
  const parent = outlineRows[row.parent];
  const lineX = parent.x + 10;
  const centerY = rowY(i) + 11;
  return [
    { x1: lineX, y1: rowY(row.parent) + 22, x2: lineX, y2: centerY },
    { x1: lineX, y1: centerY, x2: row.x, y2: centerY },
  ];
});

const outlineThread: Segment[] = [
  { x1: 14, y1: 26, x2: 14, y2: 267 },
  { x1: 14, y1: 267, x2: 28, y2: 267 },
  { x1: 38, y1: 278, x2: 38, y2: 379 },
  { x1: 38, y1: 379, x2: 52, y2: 379 },
];

const lineStyle: CSSProperties = {
  stroke: "var(--color-border)",
  strokeWidth: 2,
  fill: "none",
};

const threadStyle: CSSProperties = {
  stroke: "var(--color-thread)",
  strokeWidth: 5,
  strokeLinecap: "round",
  fill: "none",
};

const outlineLineStyle: CSSProperties = {
  stroke: "var(--color-border)",
  strokeWidth: 1.5,
  fill: "none",
};

const outlineThreadStyle: CSSProperties = {
  stroke: "var(--color-thread)",
  strokeWidth: 4,
  strokeLinecap: "round",
  fill: "none",
};

const renderSegments = (segments: Segment[], style: CSSProperties, prefix: string) =>
  segments.map((s, i) => (
    <line key={`${prefix}-${i}`} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} style={style} />
  ));

/** TreeFigure: "every node of the spec as a box colored by its level … the path from the root through Engine to ComputerPlayer is drawn as the yellow thread" */
export function TreeFigure() {
  return (
    <>
      <svg
        className="ail-wide"
        role="img"
        aria-label={label}
        viewBox="0 0 960 360"
        style={{ width: "100%", height: "auto", display: "block" }}
      >
        {renderSegments(wideLines, lineStyle, "line")}
        {renderSegments(wideThread, threadStyle, "thread")}
        {wideBoxes.map((box) => (
          <g key={box.name}>
            <rect
              x={box.x}
              y={box.y}
              width={box.width}
              height={box.height}
              rx={10}
              style={{ fill: levelFill[box.level] }}
            />
            <text
              x={box.x + box.width / 2}
              y={box.y + (box.height === 44 ? 28 : 24)}
              textAnchor="middle"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: box.fontSize,
                fontWeight: 700,
                fill: "var(--color-on-accent)",
              }}
            >
              {box.name}
            </text>
          </g>
        ))}
      </svg>
      <svg
        className="ail-narrow"
        role="img"
        aria-label={label}
        viewBox="0 0 300 534"
        style={{ width: "100%", maxWidth: "320px", height: "auto", margin: "0 auto" }}
      >
        {renderSegments(outlineLines, outlineLineStyle, "line")}
        {renderSegments(outlineThread, outlineThreadStyle, "thread")}
        {outlineRows.map((row, i) => (
          <g key={row.name}>
            <rect
              x={row.x}
              y={rowY(i)}
              width={180}
              height={22}
              rx={6}
              style={{ fill: levelFill[row.level] }}
            />
            <text
              x={row.x + 10}
              y={rowY(i) + 11}
              textAnchor="start"
              dominantBaseline="central"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 13,
                fontWeight: 700,
                fill: "var(--color-on-accent)",
              }}
            >
              {row.name}
            </text>
          </g>
        ))}
      </svg>
    </>
  );
}
