import { useState } from "react";
import { WalkTitleBar } from "./walk-title-bar";
import type { WalkTab } from "./walk-title-bar";

function TheTabsStage() {
  const [tab, setTab] = useState<WalkTab>("build");
  return <WalkTitleBar tab={tab} now="0:06" total="1:25" onPick={setTab} />;
}

function ArrowKeysStage() {
  const [tab, setTab] = useState<WalkTab>("build");
  const [asked, setAsked] = useState<WalkTab[]>([]);
  return (
    <div>
      <WalkTitleBar
        tab={tab}
        now="0:06"
        total="1:25"
        onPick={(next) => {
          setTab(next);
          setAsked((previous) => [...previous, next]);
        }}
      />
      <p>{`Asked for: ${asked.length === 0 ? "nothing" : asked.join(", ")}`}</p>
    </div>
  );
}

/** "Its stage on the parts site": one page per scenario of WalkTitleBar */
export const stages: Record<string, () => React.JSX.Element> = {
  "/home/watch/walkthrough-player/walk-title-bar/the-tabs": TheTabsStage,
  "/home/watch/walkthrough-player/walk-title-bar/arrow-keys": ArrowKeysStage,
};
