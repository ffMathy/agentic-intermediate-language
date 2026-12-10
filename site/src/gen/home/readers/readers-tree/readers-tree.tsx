import { Stack } from "../../../parts/stack/stack";

type Reader = "stakeholder" | "design" | "engineer";

type TreeNode = {
  name: string;
  x: number;
  y: number;
};

const NODE_READER: Record<string, Reader> = {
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

const READER_COLOR: Record<Reader, string> = {
  stakeholder: "var(--color-level-product)",
  design: "var(--color-level-experience)",
  engineer: "var(--color-level-system)",
};

const WIDE_NODES: TreeNode[] = [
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

const EDGES: [string, string][] = [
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

const OUTLINE_ROWS: [string, number][] = [
  ["TicTacToe", 4],
  ["App", 28],
  ["PlayAGame", 52],
  ["NewGameButton", 76],
  ["ChooseOpponent", 76],
  ["WatchADemo", 52],
  ["BoardKit", 28],
  ["Engine", 28],
  ["GameState", 52],
  ["Rules", 52],
  ["GameReducer", 52],
  ["ComputerPlayer", 52],
  ["UiKit", 28],
];

const OUTLINE_NODES: TreeNode[] = OUTLINE_ROWS.map(([name, x], i) => ({
  name,
  x,
  y: 4 + 28 * i,
}));

function findNode(nodes: TreeNode[], name: string): TreeNode {
  return nodes.find((n) => n.name === name) as TreeNode;
}

function rectProps(lit: boolean, reader: Reader) {
  return lit
    ? { fill: READER_COLOR[reader] }
    : {
        fill: "var(--color-surface-raised)",
        stroke: "var(--color-border)",
        strokeWidth: 1,
        strokeDasharray: "3 3",
      };
}

function textProps(lit: boolean) {
  return lit
    ? { fill: "var(--color-on-accent)", fontWeight: 700 }
    : { fill: "var(--color-text-muted)", fontWeight: 400 };
}

/** "the nodes written at the given reader's level are filled with their level's color, and the rest fade back" */
export function ReadersTree({ reader }: { reader: Reader }) {
  const label = `The Tic-Tac-Toe spec tree, with the level written for the ${reader} highlighted`;
  const isLit = (name: string) => NODE_READER[name] === reader;

  return (
    <Stack dir="v" gap="space.2" align="stretch">
      <svg
        className="ail-wide"
        role="img"
        aria-label={label}
        viewBox="0 0 640 200"
        style={{ width: "100%", height: "auto" }}
      >
        {EDGES.map(([from, to]) => {
          const p = findNode(WIDE_NODES, from);
          const c = findNode(WIDE_NODES, to);
          return (
            <line
              key={`${from}-${to}`}
              x1={p.x + 48}
              y1={p.y + 24}
              x2={c.x + 48}
              y2={c.y}
              stroke="var(--color-border)"
              strokeWidth={1}
            />
          );
        })}
        {WIDE_NODES.map((n) => {
          const lit = isLit(n.name);
          return (
            <g key={n.name} data-lit={lit ? "true" : "false"}>
              <rect
                x={n.x}
                y={n.y}
                width={96}
                height={24}
                rx={6}
                {...rectProps(lit, reader)}
              />
              <text
                x={n.x + 48}
                y={n.y + 12}
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily="var(--font-mono)"
                fontSize={11}
                {...textProps(lit)}
              >
                {n.name}
              </text>
            </g>
          );
        })}
      </svg>
      <svg
        className="ail-narrow"
        role="img"
        aria-label={label}
        viewBox="0 0 300 372"
        style={{ width: "100%", maxWidth: "320px", height: "auto" }}
      >
        {EDGES.map(([from, to]) => {
          const p = findNode(OUTLINE_NODES, from);
          const c = findNode(OUTLINE_NODES, to);
          const cx = p.x + 10;
          const cy = c.y + 11;
          return (
            <g key={`${from}-${to}`}>
              <line
                x1={cx}
                y1={p.y + 22}
                x2={cx}
                y2={cy}
                stroke="var(--color-border)"
                strokeWidth={1}
              />
              <line
                x1={cx}
                y1={cy}
                x2={c.x}
                y2={cy}
                stroke="var(--color-border)"
                strokeWidth={1}
              />
            </g>
          );
        })}
        {OUTLINE_NODES.map((n) => {
          const lit = isLit(n.name);
          return (
            <g key={n.name} data-lit={lit ? "true" : "false"}>
              <rect
                x={n.x}
                y={n.y}
                width={180}
                height={22}
                rx={6}
                {...rectProps(lit, reader)}
              />
              <text
                x={n.x + 10}
                y={n.y + 11}
                textAnchor="start"
                dominantBaseline="central"
                fontFamily="var(--font-mono)"
                fontSize={13}
                {...textProps(lit)}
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
  );
}
