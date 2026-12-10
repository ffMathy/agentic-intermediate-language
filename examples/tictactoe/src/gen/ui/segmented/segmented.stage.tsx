import { useState } from "react";
import { Segmented } from "./segmented";

type Opponent = "friend" | "computer";

function PickingAnotherOption() {
  const [asked, setAsked] = useState<Opponent[]>([]);
  return (
    <div>
      <Segmented<Opponent>
        label="Opponent"
        options={[
          { value: "friend", label: "Friend" },
          { value: "computer", label: "Computer" },
        ]}
        value="friend"
        onChange={(next) => setAsked((previous) => [...previous, next])}
      />
      {asked.map((value, index) => (
        <p key={index}>Asked for: {value}</p>
      ))}
    </div>
  );
}

/** "Its stage on the parts site: picking another option" */
export const stages = {
  "/ui/segmented/picking-another-option": PickingAnotherOption,
};
