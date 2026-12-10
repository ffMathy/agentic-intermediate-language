# PullRequestDiff · the spec change

✅ **Holds.** The spec file's diff shows the path "examples/tictactoe/ail/app/demo/demo.ail.md" in its file bar. It also shows the added line "+    Scenario: watch again" and the removed line "-    layout   stack(v, gap: space.4, align: center) [ StatusLine, BoardView ]", each with its leading mark.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the spec change
Given the diff is shown
Then it shows "examples/tictactoe/ail/app/demo/demo.ail.md"
And it shows the line "+    Scenario: watch again"
And it shows the line "-    layout   stack(v, gap: space.4, align: center) [ StatusLine, BoardView ]"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “examples/tictactoe/ail/app/demo/demo.ai…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “examples/tictactoe/ail/app/demo/demo.ai…”">

**The screen it ended on**

<img src="final.png" width="480" alt="the spec change: the final screen">
