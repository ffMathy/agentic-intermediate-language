# StopSystem · the system level

✅ **Holds.** The fourth journey stop (the article linked as #stop-4, "depth 3 SYSTEM") has the level 3 heading "System level: one exact shape, one exact rule, examples that run." The region "System-level spec excerpt" shows all fifteen lines, from "node Rules : fn   level: system" through "uses  GameState". Only "evaluate(board: Board) -&gt; Status" is highlighted, as a mark.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the system level
Given the page is open
Then the article "stop-4" has the level 3 heading "System level: one exact shape, one exact rule, examples that run."
And the region named "System-level spec excerpt" shows its fifteen lines, with "evaluate(board: Board) -> Status" highlighted
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “System level: one exact shape, one exac…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “System level: one exact shape, one exac…”">

2. before: scroll to “examples/tictactoe/ail/engine/rules/rul…”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “examples/tictactoe/ail/engine/rules/rul…”">

**The screen it ended on**

<img src="final.png" width="480" alt="the system level: the final screen">
