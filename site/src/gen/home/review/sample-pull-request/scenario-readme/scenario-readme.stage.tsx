import { ScenarioReadme } from "./scenario-readme";

const shot = (label: string): string =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="#f4f4f4"/><text x="150" y="105" text-anchor="middle" font-size="20" fill="#555">${label}</text></svg>`,
  )}`;

const path = "examples/tictactoe/ail/app/demo/shots/04-watch-again/README.md";

const steps = [
  { caption: "before: click “Watch”", src: shot("step 1") },
  { caption: "👁 watched, 0.2 s after click “Watch again”", src: shot("step 2") },
];

function AReadmeWithItsSteps() {
  return (
    <ScenarioReadme
      path={path}
      node="WatchADemo"
      test="watch again"
      ok={true}
      why="The board is empty again."
      steps={steps}
      src={shot("final")}
    />
  );
}

function AVerdictThatDoesNotHold() {
  return (
    <ScenarioReadme
      path={path}
      node="WatchADemo"
      test="watch again"
      ok={false}
      why="The board is empty again."
      steps={steps}
      src={shot("final")}
    />
  );
}

/** a part's stage exports `stages`: an object from each of its page paths to a React function component */
export const stages = {
  "/home/review/sample-pull-request/scenario-readme/a-readme-with-its-steps": AReadmeWithItsSteps,
  "/home/review/sample-pull-request/scenario-readme/a-verdict-that-does-not-hold": AVerdictThatDoesNotHold,
};
