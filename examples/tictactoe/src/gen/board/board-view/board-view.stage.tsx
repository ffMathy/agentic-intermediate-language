import { useState } from "react";
import type { Board, Mark, Status } from "../../engine/game-state/game-state";
import { boardFrom, other } from "../../engine/game-state/game-state";
import { BoardView } from "./board-view";

function PickingAnEmptySquare() {
  const [board, setBoard] = useState<Board>(boardFrom("___/___/___"));
  const [next, setNext] = useState<Mark>("X");
  const [asked, setAsked] = useState<number | null>(null);
  const status: Status = { kind: "playing" };
  return (
    <div>
      <BoardView
        board={board}
        status={status}
        locked={false}
        onPlace={(index) => {
          setAsked(index);
          setBoard(board.map((cell, i) => (i === index ? next : cell)));
          setNext(other(next));
        }}
      />
      <p>Asked for: {asked === null ? "nothing" : `square ${asked}`}</p>
    </div>
  );
}

function ATakenSquareDoesNothing() {
  const [board, setBoard] = useState<Board>(boardFrom("___/_X_/___"));
  const [next, setNext] = useState<Mark>("O");
  const [asked, setAsked] = useState<number | null>(null);
  const status: Status = { kind: "playing" };
  return (
    <div>
      <BoardView
        board={board}
        status={status}
        locked={false}
        onPlace={(index) => {
          setAsked(index);
          setBoard(board.map((cell, i) => (i === index ? next : cell)));
          setNext(other(next));
        }}
      />
      <p>Asked for: {asked === null ? "nothing" : `square ${asked}`}</p>
    </div>
  );
}

function TheWinningLineStandsOut() {
  const [board] = useState<Board>(boardFrom("XXX/OO_/___"));
  const [asked, setAsked] = useState<number | null>(null);
  const status: Status = { kind: "won", mark: "X", line: [0, 1, 2] };
  return (
    <div>
      <BoardView
        board={board}
        status={status}
        locked={false}
        onPlace={(index) => {
          setAsked(index);
        }}
      />
      <p>Asked for: {asked === null ? "nothing" : `square ${asked}`}</p>
    </div>
  );
}

/** "BoardView is a part: an agent performs its scenarios on the parts site" */
export const stages = {
  "/board/board-view/picking-an-empty-square": PickingAnEmptySquare,
  "/board/board-view/a-taken-square-does-nothing": ATakenSquareDoesNothing,
  "/board/board-view/the-winning-line-stands-out": TheWinningLineStandsOut,
};
