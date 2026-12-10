import type { ReactElement } from "react";
import { WalkInset } from "./walk-inset";

function ACard(): ReactElement {
  return (
    <WalkInset
      inset={{
        kind: "card",
        label: "Compile context: WatchADemo",
        lines: ["Target, design tokens, glossary", "Why chain: TicTacToe → App"],
      }}
    />
  );
}

function AScreenshot(): ReactElement {
  return (
    <WalkInset
      inset={{
        kind: "shot",
        node: "PlayAGame",
        test: "winning",
        label: "Your app today · localhost:3000",
        verdict: "MATCHES",
      }}
    />
  );
}

function Nothing(): ReactElement {
  return <WalkInset inset={{ kind: "none" }} />;
}

/** a part's stage exports `stages`: an object from each of its page paths to a React function component that shows that page */
export const stages: Record<string, () => ReactElement> = {
  "/home/watch/walkthrough-player/walk-picture/walk-inset/a-card": ACard,
  "/home/watch/walkthrough-player/walk-picture/walk-inset/a-screenshot": AScreenshot,
  "/home/watch/walkthrough-player/walk-picture/walk-inset/nothing": Nothing,
};
