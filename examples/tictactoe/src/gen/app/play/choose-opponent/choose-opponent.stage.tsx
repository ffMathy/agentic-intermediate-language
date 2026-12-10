import { useState } from "react";
import type { Opponent } from "../../../engine/game-state/game-state";
import { ChooseOpponent } from "./choose-opponent";

function SwitchingToTheComputer() {
  const [opponent, setOpponent] = useState<Opponent>("friend");
  const [askedFor, setAskedFor] = useState<Opponent | null>(null);
  return (
    <div>
      <ChooseOpponent
        opponent={opponent}
        onChange={(next) => {
          setAskedFor(next);
          setOpponent(next);
        }}
      />
      {askedFor !== null && <p>Asked for: {askedFor}</p>}
    </div>
  );
}

/** Scenario: switching to the computer */
export const stages = {
  "/app/play/choose-opponent/switching-to-the-computer": SwitchingToTheComputer,
};
