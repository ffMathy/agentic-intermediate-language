# AIL — Agentic Intermediate Language

[![Written in Agentic Intermediate Language](https://img.shields.io/badge/written%20in-Agentic%20Intermediate%20Language-b45309)](https://ffmathy.github.io/agentic-intermediate-language/)

![AIL: write the spec, let agents build the code, prove that they agree](docs/cover.png)

🌐 **[Website](https://ffmathy.github.io/agentic-intermediate-language/)**, with a playable demo. The site is itself written in AIL ([`site/`](site)).

## A spec, and the screen it proves

<table>
<tr>
<td width="55%">

[`examples/tictactoe/ail/app/play/play.ail.md`](examples/tictactoe/ail/app/play/play.ail.md)

```ail
node PlayAGame : flow   level: 2-experience
  why   Make the game understandable without instructions.   <- App
  what
    …
    Scenario: winning
      Given X has the top-left and top-middle squares,
            O has the center and bottom-left squares,
            and it is X's turn
      When X picks the top-right square
      Then the status says "X wins!"
      And the top row is highlighted
      And no more squares can be picked
```

</td>
<td>

[`shots/04-winning/`](examples/tictactoe/ail/app/play/shots/04-winning)

<img src="examples/tictactoe/ail/app/play/shots/04-winning/final.png" alt="The screen at the end of the check 'winning': X wins, top row highlighted" width="320">

</td>
</tr>
</table>

Nobody writes a test for it. When the node needs verifying again, an agent performs each scenario in the running app, the way a careful person would: it sets up the Given through the app, does the When and judges the Then. Each scenario gets a folder beside the spec, with the screen before each of the agent's actions, the screen it ended on, and a `README.md` with the steps, the test data and the verdict ([`04-winning/`](examples/tictactoe/ail/app/play/shots/04-winning)). A model checks the final screen against the node's `look`.

## A spec is a tree of small tasks

![The Tic-Tac-Toe spec as a tree: TicTacToe, its App, BoardKit, Engine and UiKit, and their nodes](site/ail/home/tree/tree-figure/shots/01-the-picture/final.png)

Every node has a folder of its own, with its screens in `shots/`. Folders mirror the tree:

```
ail/app/play/
├── play.ail.md                    PlayAGame
├── shots/                         a folder per scenario: 04-winning/README.md, step-01.png …, final.png
├── new-game-button/
│   ├── new-game-button.ail.md     NewGameButton
│   └── shots/
└── choose-opponent/
    ├── choose-opponent.ail.md     ChooseOpponent
    └── shots/
```

## How it builds

![Write, build, check, ask: four steps, repeated for every change](site/ail/home/build-loop/shots/01-four-steps/final.png)

## What you review

![A sample pull request: the spec diff and the screens are open, the generated code, checks and lock are collapsed](site/ail/home/review/sample-pull-request/shots/01-the-parts-to-review-are-open/final.png)

The spec and the proof: each scenario's README.md tells what the agent did and saw. Generated code, the lock and the screenshots are committed but collapsed: mark them in `.gitattributes` (`ail adopt` suggests the lines).

```gitattributes
src/gen/** linguist-generated=true
ail.lock.json linguist-generated=true
**/shots/** linguist-generated=true
**/shots/**/README.md -linguist-generated
```

Every pull request's description carries the build's checks: each test with ✅ or ❌, and the screen it ended on.

## Install

| Where | Install |
|---|---|
| **Claude Code** | `/plugin marketplace add ffMathy/agentic-intermediate-language`<br>`/plugin install ail@agentic-intermediate-language` |
| **Cursor** 2.5+ | `git clone https://github.com/ffMathy/agentic-intermediate-language ~/.cursor/plugins/local/ail`, then **Developer: Reload Window** |
| **GitHub Copilot CLI** | `copilot plugin marketplace add ffMathy/agentic-intermediate-language`<br>`copilot plugin install ail@agentic-intermediate-language` |
| **VS Code agent plugins** | `"chat.plugins.marketplaces": ["ffMathy/agentic-intermediate-language"]`, then install `ail` from Agent Customizations |
| **Terminal** ([Bun](https://bun.sh) 1.2+) | `bun add -g github:ffMathy/agentic-intermediate-language` |

No API key needed: builds use the login of Claude Code, Cursor or Copilot (or `ANTHROPIC_API_KEY` when set). Guides: [Claude Code](docs/claude-code.md) · [Cursor](docs/cursor.md) · [Copilot](docs/copilot.md).

Then ask for features in plain words. The agent changes the spec, never the code.

| In an agent | In a terminal | |
|---|---|---|
| `/ail:build` | `ail build` | compile what changed, then check what changed |
| `/ail:adopt` | `ail adopt` | bring an existing app under AIL |
| "show me the tree" | `ail show` | the tree, a node, or what changed (`ail show changes`) |

## Adopt an existing app

![An existing app is described by an AIL spec, which builds a new app; the same checks pass on both](site/ail/home/adopt/adopt-figure/shots/01-the-picture/final.png)

| | from |
|---|---|
| **why** | tickets (Asana, Jira, Linear) and the people who own the app |
| **what** | driving the running app: every screen and error path |
| **how** | its code: data shapes, rules, real values as examples |
| **proof** | an agent performs every scenario in the old app, screenshotting each step |

Then change the `target` and run `ail build`. The same scenarios, performed by an agent in the new app, prove it behaves like the old one.

## In pull requests

The agent does it: whenever it opens a pull request for an AIL project, or
pushes to one, its `pull-request` skill builds what the change affects,
commits and pushes the screenshots the build wrote beside the spec, and puts
the map of changed nodes and every check, with the screen each one ended on,
in the description. No CI job has to run for that.

## In CI

Run `ail build` (with `--since <base branch>` on pull requests) in each AIL
project. With what the build wrote committed, it needs no model: it checks
the spec and that the code is built from it, and runs only the checks the
committed lock does not record as passed.

## One language, for every target

| AIL | not |
|---|---|
| `list of Cell` | `Cell[]` |
| `later boolean` | `Task<bool>` |
| `nothing` | `null` |
| `state copied: boolean, starting at false` | `useState(false)` |

The target is named once, in the `target` block. Definition: [docs/language.md](docs/language.md) · design: [docs/proposal.md](docs/proposal.md).

## Editor

[`editors/vscode`](editors/vscode): highlighting, Go to Definition and Find All References for AIL in VS Code, Cursor and github.dev. Get `ail.vsix` from the latest `vscode-v…` [release](https://github.com/ffMathy/agentic-intermediate-language/releases).

## Written in Agentic Intermediate Language

[![Written in Agentic Intermediate Language](https://img.shields.io/badge/written%20in-Agentic%20Intermediate%20Language-b45309?style=for-the-badge)](https://ffmathy.github.io/agentic-intermediate-language/)

[Shapeshifter](https://github.com/ffMathy/Shapeshifter) · [Valafind](https://github.com/ffMathy/valafind) · [this website](site). Add the badge to yours:

```markdown
[![Written in Agentic Intermediate Language](https://img.shields.io/badge/written%20in-Agentic%20Intermediate%20Language-b45309)](https://ffmathy.github.io/agentic-intermediate-language/)
```

## Try the demo

```bash
cd examples/tictactoe && bun install && ail build && bun run dev
```

## Repository

```
src/                    the ail CLI and MCP server (Bun, TypeScript)
prompts/                instructions given to the compiling model
skills/ commands/ hooks/   the agent plugins (Claude Code, Cursor, Copilot)
examples/tictactoe/     the demo: spec, generated code, checks, lock file
editors/vscode/         the VS Code extension
site/                   the website, written in AIL
tests/                  toolchain tests
```

```bash
bun install && bun link && bun test && bun run typecheck
```

Inspired by [Recursive Language Models](https://arxiv.org/abs/2512.24601) (Zhang, Kraska and Khattab, MIT CSAIL): each node is compiled by a fresh call that sees only its own slice of the spec.
