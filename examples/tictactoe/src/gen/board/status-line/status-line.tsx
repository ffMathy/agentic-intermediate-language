import type { Mark, Status } from "../../engine/game-state/game-state";
import { Text } from "../../ui/text/text";

type StatusLineProps = {
  status: Status;
  next: Mark;
};

const playerColor = (mark: Mark): string =>
  mark === "X" ? "var(--color-player-x)" : "var(--color-player-o)";

/** shows exactly one message: whose turn it is, who won, or that it's a draw */
export function StatusLine({ status, next }: StatusLineProps) {
  if (status.kind === "draw") {
    return (
      <Text variant="status" align="center" live="polite">
        {"It's a draw"}
      </Text>
    );
  }
  const player: Mark = status.kind === "won" ? status.mark : next;
  const rest = status.kind === "won" ? " wins!" : "'s turn";
  return (
    <Text variant="status" align="center" live="polite">
      <span style={{ color: playerColor(player) }}>{player}</span>
      {rest}
    </Text>
  );
}
