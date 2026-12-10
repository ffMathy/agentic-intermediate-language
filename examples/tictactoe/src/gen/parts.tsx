import type { ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { stages as newGameButtonStages } from "./app/play/new-game-button/new-game-button.stage";
import { stages as chooseOpponentStages } from "./app/play/choose-opponent/choose-opponent.stage";
import { stages as boardViewStages } from "./board/board-view/board-view.stage";
import { stages as statusLineStages } from "./board/status-line/status-line.stage";
import { stages as stackStages } from "./ui/stack/stack.stage";
import { stages as textStages } from "./ui/text/text.stage";
import { stages as buttonStages } from "./ui/button/button.stage";
import { stages as segmentedStages } from "./ui/segmented/segmented.stage";

type Page = { path: string; name: string };

type Part = {
  name: string;
  stages: Record<string, ComponentType>;
  pages: Page[];
};

const parts: Part[] = [
  {
    name: "NewGameButton",
    stages: newGameButtonStages,
    pages: [
      { path: "/app/play/new-game-button/pressing-it", name: "pressing it" },
    ],
  },
  {
    name: "ChooseOpponent",
    stages: chooseOpponentStages,
    pages: [
      {
        path: "/app/play/choose-opponent/switching-to-the-computer",
        name: "switching to the computer",
      },
    ],
  },
  {
    name: "BoardView",
    stages: boardViewStages,
    pages: [
      { path: "/board/board-view/picking-an-empty-square", name: "picking an empty square" },
      { path: "/board/board-view/a-taken-square-does-nothing", name: "a taken square does nothing" },
      { path: "/board/board-view/the-winning-line-stands-out", name: "the winning line stands out" },
    ],
  },
  {
    name: "StatusLine",
    stages: statusLineStages,
    pages: [
      { path: "/board/status-line/whose-turn", name: "whose turn" },
      { path: "/board/status-line/a-win", name: "a win" },
      { path: "/board/status-line/a-draw", name: "a draw" },
    ],
  },
  {
    name: "Stack",
    stages: stackStages,
    pages: [
      { path: "/ui/stack/children-keep-their-order", name: "children keep their order" },
    ],
  },
  {
    name: "Text",
    stages: textStages,
    pages: [
      { path: "/ui/text/content-is-shown", name: "content is shown" },
    ],
  },
  {
    name: "Button",
    stages: buttonStages,
    pages: [
      { path: "/ui/button/pressing", name: "pressing" },
    ],
  },
  {
    name: "Segmented",
    stages: segmentedStages,
    pages: [
      { path: "/ui/segmented/picking-another-option", name: "picking another option" },
    ],
  },
];

function stageFor(path: string): ComponentType | undefined {
  for (const part of parts) {
    for (const page of part.pages) {
      if (page.path === path) {
        return part.stages[page.path];
      }
    }
  }
  return undefined;
}

function Index() {
  return (
    <div>
      <h1>Parts</h1>
      {parts.map((part) => (
        <section key={part.name}>
          <h2>{part.name}</h2>
          <ul>
            {part.pages.map((page) => (
              <li key={page.path}>
                <a href={page.path}>{page.name}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

const pathname = window.location.pathname;
const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
const Stage = stageFor(path);

const root = document.getElementById("root");

if (root !== null) {
  createRoot(root).render(Stage !== undefined ? <Stage /> : <Index />);
}
