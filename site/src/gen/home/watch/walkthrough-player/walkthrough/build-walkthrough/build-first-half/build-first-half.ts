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
    id: "derive",
    seconds: 9,
    branch: false,
    title: "Checks written once, then pinned",
    caption:
      "The scenarios changed, so a model turns each into a test stamped with the spec's hash. You review and commit it, and from then on it defines what is correct.",
    lines: [
      "· App: deriving checks from its scenarios",
      "· WatchADemo: deriving checks from its scenarios",
      "· WatchADemo: wrote checks/app/demo/watch-a-demo.test.tsx; review it, since it now defines \"correct\"",
      "· App: wrote checks/app/app.test.tsx; review it, since it now defines \"correct\"",
    ],
    states: { WatchADemo: "stale", App: "stale" },
    inset: {
      kind: "card",
      label: "checks/app/demo/watch-a-demo.test.tsx",
      lines: [
        "// ail-derived-from: WatchADemo@<16 hex>",
        "the demo starts on its own → test(…)",
        "the computer plays both sides → test(…)",
        "perfect play ends in a draw → test(…)",
        "watch again → test(…)",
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
      "The new file is checked: it exists, imports only what uses allows, and passes its pinned tests. If not, the old file returns and the model retries with the failures.",
    lines: [
      "· WatchADemo: attempt 1 rejected",
      "- tests: ✗ the computer plays both sides [612.00ms]",
      "error: expect(received).toBe(expected)",
      "Expected: \"O\"",
      "Received: \"\"",
      "· WatchADemo: attempt 2 with claude-code",
    ],
    states: { WatchADemo: "rejected", App: "stale" },
    inset: {
      kind: "card",
      label: "WatchADemo, attempt 1 of 3",
      lines: [
        "✓ exists",
        "✓ imports",
        "✗ tests",
        "previous version restored",
        "attempt 2 of 3 gets the failures and the earlier reply",
      ],
    },
  },
];
