import type { CSSProperties } from "react";
import { Stack } from "../../../parts/stack/stack";

export type Reader = "stakeholder" | "design" | "engineer";

export type ReadersTreeProps = {
  reader: Reader;
};

type TreeNode = {
  name: string;
  x: number;
  y: number;
};

const readerColor: Record<Reader, string> = {
  stakeholder: "var(--color-level-product)",
  design: "var(--color-level-experience)",
  engineer: "var(--color-level-system)",
};

const nodeReader: Record<string, Reader> = {
  TicTacToe: "stakeholder",
  App: "design",
  BoardKit: "design",
  UiKit: "design",
  PlayAGame: "design",
  WatchADemo: "design",
  NewGameButton: "design",
  ChooseOpponent: "design",
  Engine: "engineer",
  GameState: "engineer",
  Rules: "engineer",
  GameReducer: "engineer",
  ComputerPlayer: "engineer",
};

const wideNodes: TreeNode[] = [
  { name: "TicTacToe", x: 272, y: 8 },
  { name: "App", x: 60, y: 56 },
  { name: "BoardKit", x: 172, y: 56 },
  { name: "Engine", x: 380, y: 56 },
  { name: "UiKit", x: 488, y: 56 },
  { name: "PlayAGame", x: 8, y: 112 },
  { name: "WatchADemo", x: 112, y: 112 },
  { name: "GameState", x: 224, y: 112 },
  { name: "Rules", x: 328, y: 112 },
  { name: "GameReducer", x: 432, y: 112 },
  { name: "ComputerPlayer", x: 536, y: 112 },
  { name: "NewGameButton", x: 8, y: 168 },
  { name: "ChooseOpponent", x: 112, y: 168 },
];

const edges: [string, string][] = [
  ["TicTacToe", "App"],
  ["TicTacToe", "BoardKit"],
  ["TicTacToe", "Engine"],
  ["TicTacToe", "UiKit"],
  ["App", "PlayAGame"],
  ["App", "WatchADemo"],
  ["Engine", "GameState"],
  ["Engine", "Rules"],
  ["Engine", "GameReducer"],
  ["Engine", "ComputerPlayer"],
  ["PlayAGame", "NewGameButton"],
  ["PlayAGame", "ChooseOpponent"],
];

const outlineOrder: string[] = [
  "TicTacToe",
  "App",
  "PlayAGame",
  "NewGameButton",
  "ChooseOpponent",
  "WatchADemo",
  "BoardKit",
  "Engine",
  "GameState",
  "Rules",
  "GameReducer",
  "ComputerPlayer",
  "UiKit",
];

const outlineX: Record<string, number> = {
  TicTacToe: 4,
  App: 28,
  BoardKit: 28,
  Engine: 28,
  UiKit: 28,
  PlayAGame: 52,
  WatchADemo: 52,
  GameState: 52,
  Rules: 52,
  GameReducer: 52,
  ComputerPlayer: 52,
  NewGameButton: 76,
  ChooseOpponent: 76,
};

const outlineNodes: TreeNode[] = outlineOrder.map((name, i) => ({
  name,
  x: outlineX[name],
  y: 4 + 28 * i,
}));

const edgeStyle: CSSProperties = {
  stroke: "var(--color-border)",
  strokeWidth: 1,
};

function find(list: TreeNode[], name: string): TreeNode {
  return list.find((n) => n.name === name) as TreeNode;
}

function rectStyle(lit: boolean, reader: Reader): CSSProperties {
  return lit
    ? { fill: readerColor[reader], stroke: "none" }
    : {
        fill: "var(--color-surface-raised)",
        stroke: "var(--color-border)",
        strokeWidth: 1,
        strokeDasharray: "3 3",
      };
}

function textStyle(lit: boolean, size: number): CSSProperties {
  return {
    fontFamily: "var(--font-mono)",
    fontSize: size,
    fill: lit ? "var(--color-on-accent)" : "var(--color-text-muted)",
    fontWeight: lit ? 700 : 400,
  };
}

/** "a simplified Tic-Tac-Toe tree with thirteen of its nineteen nodes, and a note under it saying which parts are left out; the nodes written at the given reader's level are filled with their level's color, and the rest fade back" */
export function ReadersTree({ reader }: ReadersTreeProps) {
  const label = `The Tic-Tac-Toe spec tree, with the level written for the ${reader} highlighted`;
  const isLit = (name: string): boolean => nodeReader[name] === reader;

  return (
    <div>
      <Stack dir="v" gap="space.2" align="stretch">
        <svg
          className="ail-wide"
          viewBox="0 0 640 200"
          role="img"
          aria-label={label}
          style={{ width: "100%", height: "auto" }}
        >
          {edges.map(([from, to]) => {
            const p = find(wideNodes, from);
            const c = find(wideNodes, to);
            return (
              <line
                key={`${from}-${to}`}
                x1={p.x + 48}
                y1={p.y + 24}
                x2={c.x + 48}
                y2={c.y}
                style={edgeStyle}
              />
            );
          })}
          {wideNodes.map((n) => {
            const lit = isLit(n.name);
            return (
              <g key={n.name} data-lit={lit ? "true" : "false"}>
                <rect
                  x={n.x}
                  y={n.y}
                  width={96}
                  height={24}
                  rx={6}
                  style={rectStyle(lit, reader)}
                />
                <text
                  x={n.x + 48}
                  y={n.y + 12}
                  textAnchor="middle"
                  dominantBaseline="central"
                  style={textStyle(lit, 11)}
                >
                  {n.name}
                </text>
              </g>
            );
          })}
        </svg>
        <svg
          className="ail-narrow"
          viewBox="0 0 300 372"
          role="img"
          aria-label={label}
          style={{ width: "100%", maxWidth: "320px", height: "auto" }}
        >
          {edges.map(([from, to]) => {
            const p = find(outlineNodes, from);
            const c = find(outlineNodes, to);
            const lineX = p.x + 10;
            const midY = c.y + 11;
            return (
              <g key={`${from}-${to}`}>
                <line
                  x1={lineX}
                  y1={p.y + 22}
                  x2={lineX}
                  y2={midY}
                  style={edgeStyle}
                />
                <line
                  x1={lineX}
                  y1={midY}
                  x2={c.x}
                  y2={midY}
                  style={edgeStyle}
                />
              </g>
            );
          })}
          {outlineNodes.map((n) => {
            const lit = isLit(n.name);
            return (
              <g key={n.name} data-lit={lit ? "true" : "false"}>
                <rect
                  x={n.x}
                  y={n.y}
                  width={180}
                  height={22}
                  rx={6}
                  style={rectStyle(lit, reader)}
                />
                <text
                  x={n.x + 10}
                  y={n.y + 11}
                  textAnchor="start"
                  dominantBaseline="central"
                  style={textStyle(lit, 13)}
                >
                  {n.name}
                </text>
              </g>
            );
          })}
        </svg>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "var(--font-tiny)",
            fontStyle: "italic",
            color: "var(--color-text-muted)",
            margin: 0,
          }}
        >
          Simplified: the six parts inside BoardKit and UiKit are not drawn.
        </p>
      </Stack>
    </div>
  );
}
