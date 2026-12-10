import { useState } from "react";
import { NewGameButton } from "./new-game-button";

function PressingIt() {
  const [asked, setAsked] = useState(0);
  return (
    <div>
      <NewGameButton onPress={() => setAsked((n) => n + 1)} />
      <p>{`Asked for: new game × ${asked}`}</p>
    </div>
  );
}

/** Stage pages for NewGameButton: pressing it. */
export const stages = {
  "/app/play/new-game-button/pressing-it": PressingIt,
};
