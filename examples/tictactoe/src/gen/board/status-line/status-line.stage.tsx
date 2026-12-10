import { StatusLine } from "./status-line";

function WhoseTurnStage() {
  return <StatusLine status={{ kind: "playing" }} next="O" />;
}

function AWinStage() {
  return <StatusLine status={{ kind: "won", mark: "X", line: [0, 1, 2] }} next="O" />;
}

function ADrawStage() {
  return <StatusLine status={{ kind: "draw" }} next="O" />;
}

/** StatusLine is a part: one page per scenario */
export const stages = {
  "/board/status-line/whose-turn": WhoseTurnStage,
  "/board/status-line/a-win": AWinStage,
  "/board/status-line/a-draw": ADrawStage,
};
