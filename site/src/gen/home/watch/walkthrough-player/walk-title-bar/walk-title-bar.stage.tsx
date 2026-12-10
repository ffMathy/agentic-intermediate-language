import { useState } from "react";
import { WalkTitleBar } from "./walk-title-bar";

type Walk = "build" | "adopt";

function TheTabs() {
  const [tab, setTab] = useState<Walk>("build");
  return <WalkTitleBar tab={tab} now="0:06" total="1:25" onPick={setTab} />;
}

function ArrowKeys() {
  const [tab, setTab] = useState<Walk>("build");
  const [asked, setAsked] = useState<Walk[]>([]);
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
      <p>{`Asked for: ${asked.join(", ")}`}</p>
    </div>
  );
}

/** WalkTitleBar alone, one page per scenario: the tabs, arrow keys */
export const stages: Record<string, () => JSX.Element> = {
  "/home/watch/walkthrough-player/walk-title-bar/the-tabs": TheTabs,
  "/home/watch/walkthrough-player/walk-title-bar/arrow-keys": ArrowKeys,
};
