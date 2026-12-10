import type { ReactElement } from "react";
import { MiniBoard } from "./mini-board";

function MarksStage(): ReactElement {
  return (
    <svg viewBox="0 0 200 200">
      <MiniBoard x={10} y={10} cell={60} marks="X___O____" />
    </svg>
  );
}

function NumbersInEmptySquaresStage(): ReactElement {
  return (
    <svg viewBox="0 0 200 200">
      <MiniBoard x={10} y={10} cell={60} marks="XXXOO____" numbers={true} />
    </svg>
  );
}

/** "MiniBoard is a part: an agent performs its scenarios on the parts site" */
export const stages: Record<string, () => ReactElement> = {
  "/parts/mini-board/marks": MarksStage,
  "/parts/mini-board/numbers-in-empty-squares": NumbersInEmptySquaresStage,
};
