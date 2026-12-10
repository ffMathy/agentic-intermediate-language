import type { Opponent } from "../../../engine/game-state/game-state";
import { Segmented } from "../../../ui/segmented/segmented";

export type ChooseOpponentProps = {
  opponent: Opponent;
  onChange: (opponent: Opponent) => void;
};

/** two options, "Friend" and "Computer", named together as "Opponent" */
export function ChooseOpponent({ opponent, onChange }: ChooseOpponentProps) {
  return (
    <Segmented
      label="Opponent"
      options={[
        { value: "friend", label: "Friend" },
        { value: "computer", label: "Computer" },
      ]}
      value={opponent}
      onChange={onChange}
    />
  );
}
