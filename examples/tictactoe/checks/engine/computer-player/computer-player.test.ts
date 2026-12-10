// ail-derived-from: ComputerPlayer@c3511cdd0bcb0d19
import { expect, test } from "bun:test";
import { choose } from "../../../src/gen/engine/computer-player/computer-player";
import { boardFrom } from "../../../src/gen/engine/game-state/game-state";
import type { Board, Mark } from "../../../src/gen/engine/game-state/game-state";
import { evaluate } from "../../../src/gen/engine/rules/rules";

const isEmpty = (board: Board, index: number): boolean =>
  board[index] !== "X" && board[index] !== "O";

const place = (board: Board, index: number, mark: Mark): Board => {
  const next = [...board] as Board;
  next[index] = mark;
  return next;
};

const render = (board: Board): string =>
  board.map((cell) => (cell === "X" || cell === "O" ? cell : "_")).join("");

test("never loses", () => {
  const xWins: string[] = [];
  const illegal: string[] = [];
  let gamesPlayed = 0;

  const xToMove = (board: Board): void => {
    for (let i = 0; i < 9; i++) {
      if (!isEmpty(board, i)) {
        continue;
      }
      const afterX = place(board, i, "X");
      const statusAfterX = evaluate(afterX);
      if (statusAfterX.kind === "won") {
        gamesPlayed++;
        if (statusAfterX.mark === "X") {
          xWins.push(render(afterX));
        }
        continue;
      }
      if (statusAfterX.kind === "draw") {
        gamesPlayed++;
        continue;
      }
      const o = choose(afterX, "O");
      if (!Number.isInteger(o) || o < 0 || o > 8 || !isEmpty(afterX, o)) {
        illegal.push(`${render(afterX)} -> ${String(o)}`);
        continue;
      }
      const afterO = place(afterX, o, "O");
      const statusAfterO = evaluate(afterO);
      if (statusAfterO.kind === "playing") {
        xToMove(afterO);
      } else {
        gamesPlayed++;
        if (statusAfterO.kind === "won" && statusAfterO.mark === "X") {
          xWins.push(render(afterO));
        }
      }
    }
  };

  xToMove(boardFrom("___/___/___"));

  expect(illegal).toEqual([]);
  expect(gamesPlayed).toBeGreaterThan(0);
  expect(xWins).toEqual([]);
});
