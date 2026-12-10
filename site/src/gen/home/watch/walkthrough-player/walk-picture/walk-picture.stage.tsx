import type { Walkthrough } from "../walkthrough/walkthrough";
import { WalkPicture } from "./walk-picture";

const buildWalkthrough: Walkthrough = {
  command: "ail build",
  place: "terminal",
  picture: "Tic-Tac-Toe spec · 16 nodes",
  rest: "fresh",
  beats: [
    {
      id: "start",
      title: "Everything up to date",
      caption: "Every node matches its code.",
      seconds: 8,
      branch: false,
      lines: ["$ ail build"],
      states: {},
      inset: { kind: "none" },
    },
    {
      id: "stale",
      title: "A spec changes",
      caption: "WatchADemo changed, so it and App are out of date.",
      seconds: 10,
      branch: false,
      lines: ["$ ail build", "2 nodes out of date"],
      states: { App: "stale", WatchADemo: "stale" },
      inset: { kind: "none" },
    },
  ],
};

const adoptWalkthrough: Walkthrough = {
  command: "ail adopt",
  place: "terminal",
  picture: "Tic-Tac-Toe spec · 16 nodes",
  rest: "unwritten",
  beats: [
    {
      id: "slice",
      title: "Pick a slice",
      caption: "Adoption starts with one slice of the app.",
      seconds: 10,
      branch: false,
      lines: ["$ ail adopt PlayAGame"],
      states: { PlayAGame: "slice" },
      inset: { kind: "none" },
    },
  ],
};

/** "a part's stage exports `stages`: an object from each of its page paths to a React function component". */
export const stages = {
  "/home/watch/walkthrough-player/walk-picture/a-stale-chapter": function AStaleChapter() {
    return <WalkPicture walkthrough={buildWalkthrough} chapter={1} />;
  },
  "/home/watch/walkthrough-player/walk-picture/nodes-with-no-spec-yet": function NodesWithNoSpecYet() {
    return <WalkPicture walkthrough={adoptWalkthrough} chapter={0} />;
  },
};
