import type { Board, Status } from "../../engine/game-state/game-state";
import { Text } from "../../ui/text/text";

type BoardViewProps = {
  board: Board;
  status: Status;
  locked: boolean;
  onPlace: (index: number) => void;
};

/** "shows 9 squares in 3 rows of 3; each square is empty, X or O" */
export function BoardView({ board, status, locked, onPlace }: BoardViewProps) {
  const winning: number[] = status.kind === "won" ? status.line : [];
  return (
    <div
      role="grid"
      aria-label="Board"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "var(--space-1)",
        background: "var(--color-surface)",
        width: "100%",
      }}
    >
      {board.map((cell, index) => {
        const mark = cell === "X" || cell === "O" ? cell : null;
        const pickable = mark === null && status.kind === "playing" && !locked;
        const row = Math.floor(index / 3) + 1;
        const column = (index % 3) + 1;
        const content = mark === null ? "empty" : mark;
        return (
          <button
            key={index}
            type="button"
            aria-label={`Row ${row}, column ${column}, ${content}`}
            disabled={!pickable}
            onClick={() => {
              if (pickable) {
                onPlace(index);
              }
            }}
            style={{
              aspectRatio: "1",
              borderRadius: "var(--radius-md)",
              background: winning.includes(index)
                ? "var(--color-highlight)"
                : "var(--color-surface-raised)",
              border: "none",
              cursor: pickable ? "pointer" : "default",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {mark === null ? null : (
              <Text
                variant="mark"
                align="center"
                color={mark === "X" ? "color.player.x" : "color.player.o"}
              >
                {mark}
              </Text>
            )}
          </button>
        );
      })}
    </div>
  );
}
