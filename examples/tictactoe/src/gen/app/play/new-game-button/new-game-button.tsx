import { Button } from "../../../ui/button/button";

/** When the player presses "New game", then a new game is asked for, once. */
export function NewGameButton({ onPress }: { onPress: () => void }) {
  return (
    <Button variant="secondary" onPress={onPress}>
      New game
    </Button>
  );
}
