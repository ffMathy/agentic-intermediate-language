import { useState } from "react";
import type { Beat } from "../walkthrough/walkthrough";
import { WalkTimeline } from "./walk-timeline";

function beat(id: string, title: string, seconds: number): Beat {
  return {
    id,
    title,
    caption: "",
    seconds,
    branch: false,
    lines: [],
    states: {},
    inset: { kind: "none" },
  };
}

const BEATS: Beat[] = [beat("one", "One", 6), beat("two", "Two", 9), beat("three", "Three", 9)];

/** the stage pages of WalkTimeline, one per scenario */
export const stages = {
  "/home/watch/walkthrough-player/walk-timeline/the-chapters": function TheChapters() {
    const [chapter, setChapter] = useState(1);
    const [played, setPlayed] = useState(0.5);
    return (
      <WalkTimeline
        beats={BEATS}
        chapter={chapter}
        played={played}
        onPick={(picked) => {
          setChapter(picked);
          setPlayed(0);
        }}
      />
    );
  },
  "/home/watch/walkthrough-player/walk-timeline/picking-a-chapter": function PickingAChapter() {
    const [chapter, setChapter] = useState(0);
    const [played, setPlayed] = useState(0);
    const [asked, setAsked] = useState<number[]>([]);
    return (
      <div>
        <WalkTimeline
          beats={BEATS}
          chapter={chapter}
          played={played}
          onPick={(picked) => {
            setChapter(picked);
            setPlayed(0);
            setAsked((previous) => [...previous, picked]);
          }}
        />
        <p>Asked for: {asked.map((picked) => `chapter ${picked + 1}`).join(", ")}</p>
      </div>
    );
  },
};
