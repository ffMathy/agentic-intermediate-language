import { useState } from "react";
import { SpecTree } from "./spec-tree";

function ScreenshotsBesideTheirSpec() {
  const [picked, setPicked] = useState("board/board.ail.md");
  return (
    <SpecTree
      files={[
        "app/app.ail.md",
        "app/play/play.ail.md",
        "board/board.ail.md",
        "board/board-view/board-view.ail.md",
      ]}
      shots={["app/shots/01-a.png", "board/board-view/shots/01-b.png"]}
      picked={picked}
      onPick={setPicked}
    />
  );
}

/** "Scenario: screenshots beside their spec" */
export const stages = {
  "/home/sections/spec-browser/spec-tree/screenshots-beside-their-spec":
    ScreenshotsBesideTheirSpec,
};
