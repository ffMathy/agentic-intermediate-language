import type { ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { stages as journeyStopStages } from "./home/journey/journey-stop/journey-stop.stage";
import { stages as walkTitleBarStages } from "./home/watch/walkthrough-player/walk-title-bar/walk-title-bar.stage";
import { stages as walkTerminalStages } from "./home/watch/walkthrough-player/walk-terminal/walk-terminal.stage";
import { stages as walkPictureStages } from "./home/watch/walkthrough-player/walk-picture/walk-picture.stage";
import { stages as walkInsetStages } from "./home/watch/walkthrough-player/walk-picture/walk-inset/walk-inset.stage";
import { stages as walkCaptionStages } from "./home/watch/walkthrough-player/walk-caption/walk-caption.stage";
import { stages as walkControlsStages } from "./home/watch/walkthrough-player/walk-controls/walk-controls.stage";
import { stages as walkTimelineStages } from "./home/watch/walkthrough-player/walk-timeline/walk-timeline.stage";
import { stages as readersTreeStages } from "./home/readers/readers-tree/readers-tree.stage";
import { stages as scenarioReadmeStages } from "./home/review/sample-pull-request/scenario-readme/scenario-readme.stage";
import { stages as specTreeStages } from "./home/sections/spec-browser/spec-tree/spec-tree.stage";
import { stages as stackStages } from "./parts/stack/stack.stage";
import { stages as sectionStages } from "./parts/section/section.stage";
import { stages as sectionHeadingStages } from "./parts/section-heading/section-heading.stage";
import { stages as codeBlockStages } from "./parts/code-block/code-block.stage";
import { stages as copyCommandStages } from "./parts/copy-command/copy-command.stage";
import { stages as miniBoardStages } from "./parts/mini-board/mini-board.stage";
import { stages as specEditorStages } from "./parts/spec-editor/spec-editor.stage";
import { stages as specShotStages } from "./parts/spec-shot/spec-shot.stage";

const allStages: Record<string, ComponentType> = {
  ...journeyStopStages,
  ...walkTitleBarStages,
  ...walkTerminalStages,
  ...walkPictureStages,
  ...walkInsetStages,
  ...walkCaptionStages,
  ...walkControlsStages,
  ...walkTimelineStages,
  ...readersTreeStages,
  ...scenarioReadmeStages,
  ...specTreeStages,
  ...stackStages,
  ...sectionStages,
  ...sectionHeadingStages,
  ...codeBlockStages,
  ...copyCommandStages,
  ...miniBoardStages,
  ...specEditorStages,
  ...specShotStages,
};

const parts: { name: string; pages: { path: string; title: string }[] }[] = [
  {
    name: "JourneyStop",
    pages: [
      { path: "/home/journey/journey-stop/a-stop", title: "a stop" },
      { path: "/home/journey/journey-stop/a-stop-with-a-file-to-browse", title: "a stop with a file to browse" },
    ],
  },
  {
    name: "WalkTitleBar",
    pages: [
      { path: "/home/watch/walkthrough-player/walk-title-bar/the-tabs", title: "the tabs" },
      { path: "/home/watch/walkthrough-player/walk-title-bar/arrow-keys", title: "arrow keys" },
    ],
  },
  {
    name: "WalkTerminal",
    pages: [
      { path: "/home/watch/walkthrough-player/walk-terminal/lines-kept-exactly", title: "lines kept exactly" },
      { path: "/home/watch/walkthrough-player/walk-terminal/the-caret", title: "the caret" },
      { path: "/home/watch/walkthrough-player/walk-terminal/nothing-printed", title: "nothing printed" },
    ],
  },
  {
    name: "WalkPicture",
    pages: [
      { path: "/home/watch/walkthrough-player/walk-picture/a-stale-chapter", title: "a stale chapter" },
      { path: "/home/watch/walkthrough-player/walk-picture/nodes-with-no-spec-yet", title: "nodes with no spec yet" },
    ],
  },
  {
    name: "WalkInset",
    pages: [
      { path: "/home/watch/walkthrough-player/walk-picture/walk-inset/a-card", title: "a card" },
      { path: "/home/watch/walkthrough-player/walk-picture/walk-inset/a-screenshot", title: "a screenshot" },
      { path: "/home/watch/walkthrough-player/walk-picture/walk-inset/nothing", title: "nothing" },
    ],
  },
  {
    name: "WalkCaption",
    pages: [
      { path: "/home/watch/walkthrough-player/walk-caption/a-branch-chapter", title: "a branch chapter" },
    ],
  },
  {
    name: "WalkControls",
    pages: [
      { path: "/home/watch/walkthrough-player/walk-controls/on-the-first-chapter", title: "on the first chapter" },
      { path: "/home/watch/walkthrough-player/walk-controls/moving-on", title: "moving on" },
    ],
  },
  {
    name: "WalkTimeline",
    pages: [
      { path: "/home/watch/walkthrough-player/walk-timeline/the-chapters", title: "the chapters" },
      { path: "/home/watch/walkthrough-player/walk-timeline/picking-a-chapter", title: "picking a chapter" },
    ],
  },
  {
    name: "ReadersTree",
    pages: [
      { path: "/home/readers/readers-tree/the-stakeholder-s-level", title: "the stakeholder's level" },
    ],
  },
  {
    name: "ScenarioReadme",
    pages: [
      { path: "/home/review/sample-pull-request/scenario-readme/a-readme-with-its-steps", title: "a README with its steps" },
      { path: "/home/review/sample-pull-request/scenario-readme/a-verdict-that-does-not-hold", title: "a verdict that does not hold" },
    ],
  },
  {
    name: "SpecTree",
    pages: [
      { path: "/home/sections/spec-browser/spec-tree/screenshots-beside-their-spec", title: "screenshots beside their spec" },
    ],
  },
  {
    name: "Stack",
    pages: [
      { path: "/parts/stack/children-keep-their-order", title: "children keep their order" },
    ],
  },
  {
    name: "Section",
    pages: [
      { path: "/parts/section/an-anchored-band", title: "an anchored band" },
    ],
  },
  {
    name: "SectionHeading",
    pages: [
      { path: "/parts/section-heading/a-full-heading", title: "a full heading" },
      { path: "/parts/section-heading/just-a-heading", title: "just a heading" },
    ],
  },
  {
    name: "CodeBlock",
    pages: [
      { path: "/parts/code-block/shown-exactly", title: "shown exactly" },
      { path: "/parts/code-block/the-thread-is-marked", title: "the thread is marked" },
      { path: "/parts/code-block/a-caption", title: "a caption" },
      { path: "/parts/code-block/a-long-line-wraps-under-itself", title: "a long line wraps under itself" },
    ],
  },
  {
    name: "CopyCommand",
    pages: [
      { path: "/parts/copy-command/copying", title: "copying" },
    ],
  },
  {
    name: "MiniBoard",
    pages: [
      { path: "/parts/mini-board/marks", title: "marks" },
      { path: "/parts/mini-board/numbers-in-empty-squares", title: "numbers in empty squares" },
    ],
  },
  {
    name: "SpecEditor",
    pages: [
      { path: "/parts/spec-editor/readable-before-the-editor-loads", title: "readable before the editor loads" },
    ],
  },
  {
    name: "SpecShot",
    pages: [
      { path: "/parts/spec-shot/a-screenshot-is-shown", title: "a screenshot is shown" },
    ],
  },
];

const rawPath = window.location.pathname;
const path = rawPath.length > 1 && rawPath.endsWith("/") ? rawPath.slice(0, -1) : rawPath;
const Page = Object.prototype.hasOwnProperty.call(allStages, path) ? allStages[path] : undefined;

const root = document.getElementById("root");

if (root) {
  createRoot(root).render(
    Page ? (
      <Page />
    ) : (
      <div>
        <h1>Parts</h1>
        {parts.map((part) => (
          <div key={part.name}>
            <h2>{part.name}</h2>
            <ul>
              {part.pages.map((page) => (
                <li key={page.path}>
                  <a href={page.path}>{page.title}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    ),
  );
}
