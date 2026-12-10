import type { CSSProperties, ReactElement } from "react";

const promises: string[] = [
  "1 take turns",
  "2 win or draw",
  "3 friend or computer",
  "4 never loses",
  "5 new game",
  "6 watch a demo",
];

const owners: string[] = [
  "PlayAGame",
  "Rules",
  "ChooseOpponent",
  "ComputerPlayer",
  "NewGameButton",
  "WatchADemo",
];

const svgStyle: CSSProperties = {
  width: "100%",
  maxWidth: "360px",
  height: "auto",
  display: "block",
};

/** "six promises on the left, each joined to the node that keeps it on the right; promise 4 and its owner stand out, and their joining line moves" */
export function ProductFigure(): ReactElement {
  return (
    <svg
      viewBox="0 0 360 256"
      style={svgStyle}
      role="img"
      aria-label="Each of the six promises is joined to the node that keeps it; promise 4 goes to ComputerPlayer"
    >
      {promises.map((promise, i) => {
        const y = 8 + 38 * i;
        const isFour = i === 3;
        const owner = owners[i];
        const isKeeper = owner === "ComputerPlayer";
        return (
          <g key={promise}>
            <line
              x1={158}
              y1={y + 14}
              x2={222}
              y2={y + 14}
              strokeWidth={isFour ? 4 : 1}
              strokeDasharray={isFour ? "6 4" : undefined}
              style={
                isFour
                  ? {
                      stroke: "var(--color-thread-strong)",
                      animation: "ail-dash 1s linear infinite",
                    }
                  : { stroke: "var(--color-border)" }
              }
            />
            <rect
              x={8}
              y={y}
              width={150}
              height={28}
              rx={14}
              strokeWidth={isFour ? 2 : 1}
              style={
                isFour
                  ? {
                      fill: "var(--color-thread)",
                      stroke: "var(--color-thread-strong)",
                    }
                  : {
                      fill: "var(--color-surface)",
                      stroke: "var(--color-border)",
                    }
              }
            />
            <text
              x={22}
              y={y + 18}
              fontSize={12}
              fontWeight={isFour ? 700 : undefined}
              style={{
                fill: "var(--color-text)",
                fontFamily: "var(--font-sans)",
              }}
            >
              {promise}
            </text>
            <rect
              x={222}
              y={y}
              width={130}
              height={28}
              rx={6}
              strokeWidth={isKeeper ? undefined : 1}
              style={
                isKeeper
                  ? {
                      fill: "var(--color-level-system)",
                      stroke: "none",
                    }
                  : {
                      fill: "var(--color-surface)",
                      stroke: "var(--color-border)",
                    }
              }
            />
            <text
              x={232}
              y={y + 18}
              fontSize={11}
              fontWeight={isKeeper ? 700 : undefined}
              style={{
                fill: isKeeper ? "var(--color-on-accent)" : "var(--color-text)",
                fontFamily: "var(--font-mono)",
              }}
            >
              {owner}
            </text>
          </g>
        );
      })}
      <text
        x={180}
        y={250}
        textAnchor="middle"
        fontSize={12}
        style={{
          fill: "var(--color-text-muted)",
          fontFamily: "var(--font-sans)",
        }}
      >
        every promise is refined-by the node that keeps it
      </text>
    </svg>
  );
}
