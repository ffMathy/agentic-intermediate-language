import type { Beat } from "../../walkthrough";

/** The first five chapters of the build walkthrough: from the edit to the rejected first attempt. */
export const BUILD_FIRST_HALF: Beat[] = [
  {
    id: "edit",
    seconds: 6,
    branch: false,
    title: "The spec changes, not code",
    caption:
      "The spec is the source of truth, so the change goes there: one move every 500 ms. Five lines change. Nobody touches src/gen; hooks block edits there.",
    lines: ["$ ail build"],
    states: { WatchADemo: "writing" },
    inset: {
      kind: "card",
      label: "ail/app/demo/demo.ail.md: 600 → 500 ms on five lines",
      lines: [
        "what      one move every 500 ms",
        "scenario  When 500 ms pass",
        "scenario  When another 500 ms pass",
        "how       decide one move every 500 ms",
        "binds     autoplay … after 500 ms …",
      ],
    },
  },
  {
    id: "stale",
    seconds: 9,
    branch: false,
    title: "What is out of date",
    caption:
      "A compile hash covers a node's spec, the contracts it uses, and the target settings, tokens and terms it uses. A why is intent, and rebuilds nothing. WatchADemo changed, so it is stale; App uses its contract, so it is too.",
    lines: [],
    states: { WatchADemo: "stale", App: "stale" },
    inset: {
      kind: "card",
      label: "A node's compile hash covers",
      lines: [
        "its own spec, but its why",
        "the contract (what + binds) of each node it uses",
        "the target settings it uses",
        "the tokens and glossary terms it uses",
      ],
    },
  },
  {
    id: "scenarios",
    seconds: 9,
    branch: false,
    title: "No test code to write",
    caption:
      "Four scenarios changed, and no test file is written for them. WatchADemo is a flow with a look, so its scenarios are the test: after the build, an agent performs them in the running app.",
    lines: [],
    states: { WatchADemo: "stale", App: "stale" },
    inset: {
      kind: "card",
      label: "ail/app/demo/demo.ail.md: its scenarios",
      lines: [
        "the demo starts on its own",
        "the computer plays both sides",
        "perfect play ends in a draw",
        "watch again",
        "no test file: an agent performs each one, as a person would",
      ],
    },
  },
  {
    id: "isolate",
    seconds: 9,
    branch: false,
    title: "Each node sees only its slice",
    caption:
      "WatchADemo is compiled alone. The model gets the target settings, tokens and terms it uses, its parents' why, its full spec and only the contracts of what it uses. It may write one file.",
    lines: ["· WatchADemo: attempt 1 with claude-code"],
    states: {
      WatchADemo: "compiling",
      App: "stale",
      StatusLine: "contract",
      BoardView: "contract",
      GameState: "contract",
      GameReducer: "contract",
      ComputerPlayer: "contract",
      Stack: "contract",
      Button: "contract",
    },
    inset: {
      kind: "card",
      label: "Compile context: WatchADemo",
      lines: [
        "The target settings, tokens and terms it uses",
        "Why chain: TicTacToe → App",
        "The node to implement: WatchADemo, full spec",
        "Contracts only: StatusLine, BoardView, GameState, GameReducer, ComputerPlayer, Stack, Button",
        "Never sent: other nodes' how, src/gen files",
        "The only file it may write: src/gen/app/demo/watch-a-demo.tsx",
      ],
    },
  },
  {
    id: "verify",
    seconds: 10,
    branch: false,
    title: "Rejected, then tried again",
    caption:
      "The new file is checked before anything runs: it exists, imports only what uses allows, and typechecks. If not, the old file returns and the model retries with the errors.",
    lines: [
      "· WatchADemo: attempt 1 rejected",
      "- typecheck: src/gen/app/demo/watch-a-demo.tsx(38,22): error TS2345: Argument of type 'number' is not assignable to parameter of type 'Square'.",
      "· WatchADemo: attempt 2 with claude-code",
    ],
    states: { WatchADemo: "rejected", App: "stale" },
    inset: {
      kind: "card",
      label: "WatchADemo, attempt 1 of 3",
      lines: [
        "✓ exists",
        "✓ imports",
        "✗ typecheck",
        "previous version restored",
        "attempt 2 of 3 gets the errors and the earlier reply",
      ],
    },
  },
];
