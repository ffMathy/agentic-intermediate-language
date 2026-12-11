# StopBuild · the build

✅ **Holds.** The fifth stop's article, which the journey map links to as "#stop-5" ("5 Build"), has the level 3 heading "Build: an agent compiles the node, seeing only its own slice." Its region "Generated code excerpt" shows the seven lines: the doc comment, "export function choose(board: Board, me: Mark = "O"): number {", "let bestIndex = -1;", "let bestScore = -Infinity;", "…", "return bestIndex;" and "}". "export function choose" is a highlighted mark, shown in yellow.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the build
Given the page is open
Then the article "stop-5" has the level 3 heading "Build: an agent compiles the node, seeing only its own slice."
And the region named "Generated code excerpt" shows its seven lines, with "export function choose" highlighted
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Build: an agent compiles the node, seei…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Build: an agent compiles the node, seei…”">

2. before: scroll to “Generated code excerpt”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Generated code excerpt”">

**The screen it ended on**

<img src="final.png" width="480" alt="the build: the final screen">
