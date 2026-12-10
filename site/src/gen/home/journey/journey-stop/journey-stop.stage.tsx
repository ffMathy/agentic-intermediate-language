import { JourneyStop } from "./journey-stop";

function AStop() {
  return (
    <JourneyStop
      number={4}
      color="color.level.system"
      depth="depth 3"
      chip="SYSTEM"
      reader="engineers"
      headline="System level"
      explanation="The system level says how the promise is kept, in enough detail to build it."
      lines={["4. The computer never loses.", "5. New game"]}
      label="Spec excerpt"
      file="examples/tictactoe/tictactoe.ail.md"
      highlight={["never loses"]}
      turnsInto="Tests."
      figure={<span>Figure</span>}
    />
  );
}

function AStopWithAFileToBrowse() {
  return (
    <JourneyStop
      number={4}
      color="color.level.system"
      depth="depth 3"
      chip="SYSTEM"
      reader="engineers"
      headline="System level"
      explanation="The system level says how the promise is kept, in enough detail to build it."
      lines={["4. The computer never loses.", "5. New game"]}
      label="Spec excerpt"
      file="examples/tictactoe/ail-file.ail.md"
      highlight={["never loses"]}
      turnsInto="Tests."
      figure={<span>Figure</span>}
      browse="#spec/tictactoe/ail-file.ail.md"
    />
  );
}

/** "Every stop has the same anatomy, so the visitor compares levels instead of learning a new layout each time." */
export const stages = {
  "/home/journey/journey-stop/a-stop": AStop,
  "/home/journey/journey-stop/a-stop-with-a-file-to-browse": AStopWithAFileToBrowse,
};
