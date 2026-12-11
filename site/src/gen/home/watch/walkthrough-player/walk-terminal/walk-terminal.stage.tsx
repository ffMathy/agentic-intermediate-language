import type { ReactElement } from "react";
import { WalkTerminal } from "./walk-terminal";

function LinesKeptExactly(): ReactElement {
  return (
    <WalkTerminal
      place="terminal · examples/tictactoe"
      lines={["$ ail build", "✓ spec     no errors"]}
      caret={false}
    />
  );
}

function TheCaret(): ReactElement {
  return (
    <WalkTerminal
      place="terminal · examples/tictactoe"
      lines={["· WatchADemo: an agent performs its scenarios in the app (http://localhost:4173)"]}
      caret={true}
    />
  );
}

function NothingPrinted(): ReactElement {
  return <WalkTerminal place="terminal · examples/tictactoe" lines={[]} caret={false} />;
}

/** "WalkTerminal is a part: an agent performs its scenarios on the parts site" */
export const stages: Record<string, () => ReactElement> = {
  "/home/watch/walkthrough-player/walk-terminal/lines-kept-exactly": LinesKeptExactly,
  "/home/watch/walkthrough-player/walk-terminal/the-caret": TheCaret,
  "/home/watch/walkthrough-player/walk-terminal/nothing-printed": NothingPrinted,
};
