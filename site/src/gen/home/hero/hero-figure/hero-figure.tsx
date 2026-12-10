import { MiniBoard } from "../../../parts/mini-board/mini-board";

const strata = [
  {
    y: 96,
    fill: "var(--color-level-product)",
    name: "Product",
    reader: "anyone",
  },
  {
    y: 154,
    fill: "var(--color-level-experience)",
    name: "Experience",
    reader: "design · QA",
  },
  {
    y: 212,
    fill: "var(--color-level-system)",
    name: "System",
    reader: "engineers",
  },
];

/** "a picture of a speech bubble saying "Tic-Tac-Toe." and then "The computer never loses.", three colored layers named Product, Experience and System, a block of code and a small game board, joined by one yellow line" */
export function HeroFigure() {
  return (
    <svg
      viewBox="0 0 320 442"
      role="img"
      aria-label="One sentence sinks through three levels of spec and comes out as code and a game board"
      style={{
        width: "100%",
        maxWidth: "340px",
        height: "auto",
        display: "block",
        margin: "0 auto",
      }}
    >
      <rect
        x={20}
        y={10}
        width={280}
        height={72}
        rx={12}
        strokeWidth={1.5}
        style={{
          fill: "var(--color-surface)",
          stroke: "var(--color-border)",
        }}
      />
      <path
        d="M44 80 L40 94 L68 80 Z"
        style={{ fill: "var(--color-surface)", stroke: "none" }}
      />
      <path
        d="M44 82 L40 94 L68 82"
        strokeWidth={1.5}
        style={{ fill: "none", stroke: "var(--color-border)" }}
      />
      <text
        x={160}
        y={34}
        textAnchor="middle"
        fontSize={13}
        fontWeight={600}
        style={{
          fill: "var(--color-text-muted)",
          fontFamily: "var(--font-sans)",
        }}
      >
        Tic-Tac-Toe.
      </text>
      <text
        x={160}
        y={62}
        textAnchor="middle"
        fontSize={19}
        fontWeight={700}
        style={{
          fill: "var(--color-text)",
          fontFamily: "var(--font-display)",
        }}
      >
        The computer never loses.
      </text>
      {strata.map((stratum) => (
        <rect
          key={stratum.name}
          x={40}
          y={stratum.y}
          width={240}
          height={52}
          rx={8}
          style={{ fill: stratum.fill }}
        />
      ))}
      {strata.map((stratum) => (
        <text
          key={stratum.name}
          x={52}
          y={stratum.y + 31}
          fontSize={13}
          fontWeight={600}
          style={{
            fill: "var(--color-on-accent)",
            fontFamily: "var(--font-sans)",
          }}
        >
          {stratum.name}
        </text>
      ))}
      {strata.map((stratum) => (
        <text
          key={stratum.name}
          x={268}
          y={stratum.y + 31}
          textAnchor="end"
          fontSize={12}
          opacity={0.85}
          style={{
            fill: "var(--color-on-accent)",
            fontFamily: "var(--font-sans)",
          }}
        >
          {stratum.reader}
        </text>
      ))}
      <line
        x1={28}
        y1={104}
        x2={28}
        y2={254}
        strokeWidth={1.5}
        style={{ stroke: "var(--color-text-muted)", fill: "none" }}
      />
      <path
        d="M23 246 L28 256 L33 246"
        strokeWidth={1.5}
        style={{ stroke: "var(--color-text-muted)", fill: "none" }}
      />
      <text
        x={14}
        y={180}
        transform="rotate(-90 14 180)"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={12}
        style={{
          fill: "var(--color-text-muted)",
          fontFamily: "var(--font-sans)",
        }}
      >
        more precise
      </text>
      <line
        x1={160}
        y1={82}
        x2={160}
        y2={348}
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray={400}
        style={{
          stroke: "var(--color-thread)",
          animation: "ail-thread 2.4s ease-out 1 both",
        }}
      />
      <rect
        x={40}
        y={272}
        width={240}
        height={64}
        rx={8}
        style={{ fill: "var(--color-code)" }}
      />
      <text
        x={54}
        y={294}
        fontSize={12}
        style={{
          fill: "var(--color-code-text)",
          fontFamily: "var(--font-mono)",
        }}
      >
        export function choose(
      </text>
      <text
        x={66}
        y={310}
        fontSize={12}
        style={{
          fill: "var(--color-code-text)",
          fontFamily: "var(--font-mono)",
        }}
      >
        board: Board, me: Mark = "O"
      </text>
      <text
        x={54}
        y={326}
        fontSize={12}
        style={{
          fill: "var(--color-code-text)",
          fontFamily: "var(--font-mono)",
        }}
      >
        {"): number {"}
      </text>
      <MiniBoard x={118} y={348} cell={28} marks="X___O____" />
    </svg>
  );
}
