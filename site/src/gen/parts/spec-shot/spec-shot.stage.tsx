import type { ComponentType } from "react";
import { SpecShot } from "./spec-shot";

const sampleSrc =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" fill="#ffffff"/><rect x="20" y="20" width="280" height="160" fill="#e8eef7"/></svg>',
  );

function AScreenshotIsShown() {
  return (
    <SpecShot
      node="BoardView"
      test="a win"
      path="board/board-view/shots/01-a-win.png"
      src={sampleSrc}
    />
  );
}

/** "Its stage on the parts site" */
export const stages: Record<string, ComponentType> = {
  "/parts/spec-shot/a-screenshot-is-shown": AScreenshotIsShown,
};
