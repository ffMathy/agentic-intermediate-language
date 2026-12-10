import { useState } from "react";
import type { ComponentType } from "react";
import { WalkControls } from "./walk-controls";
import type { WalkMode } from "./walk-controls";

const chapterCount = 3;

function WalkControlsStage({
  startChapter,
  startMode,
  showAsked,
}: {
  startChapter: number;
  startMode: WalkMode;
  showAsked: boolean;
}) {
  const [chapter, setChapter] = useState(startChapter);
  const [mode, setMode] = useState<WalkMode>(startMode);
  const [asked, setAsked] = useState<string[]>([]);
  return (
    <div>
      <WalkControls
        mode={mode}
        first={chapter === 0}
        last={chapter === chapterCount - 1}
        onPrevious={() => {
          setChapter((c) => Math.max(0, c - 1));
          setAsked((a) => [...a, "previous chapter"]);
        }}
        onPlay={() => {
          setMode((m) => (m === "pause" ? "play" : "pause"));
          setAsked((a) => [...a, "play"]);
        }}
        onNext={() => {
          setChapter((c) => Math.min(chapterCount - 1, c + 1));
          setAsked((a) => [...a, "next chapter"]);
        }}
      />
      {showAsked && asked.length > 0 ? (
        <p>Asked for: {asked.join(", ")}</p>
      ) : null}
    </div>
  );
}

/** "Scenario: on the first chapter" and "Scenario: moving on" */
export const stages: Record<string, ComponentType> = {
  "/home/watch/walkthrough-player/walk-controls/on-the-first-chapter": () => (
    <WalkControlsStage startChapter={0} startMode="play" showAsked={false} />
  ),
  "/home/watch/walkthrough-player/walk-controls/moving-on": () => (
    <WalkControlsStage startChapter={1} startMode="pause" showAsked={true} />
  ),
};
