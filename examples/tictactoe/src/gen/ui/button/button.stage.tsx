import { useState } from "react";
import { Button } from "./button";

function PressingStage() {
  const [presses, setPresses] = useState(0);
  return (
    <div>
      <Button variant="primary" onPress={() => setPresses((n) => n + 1)}>
        New game
      </Button>
      <p role="status">Action ran: {presses}</p>
    </div>
  );
}

/** Scenario: pressing */
export const stages: Record<string, () => React.JSX.Element> = {
  "/ui/button/pressing": PressingStage,
};
