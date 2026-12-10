# PullRequestDiff · the spec change

✅ **Holds.** The diff's file bar shows "examples/tictactoe/ail/app/demo/demo.ail.md" with the "spec" tag. Among its lines it shows the added line "+    Scenario: watch again" with a green background. It also shows the removed line "-    layout   stack(v, gap: space.4, align: center) [ StatusLine, BoardView ]" with a red background, followed by its added replacement.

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

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Three readers”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Three readers”">

2. before: scroll to “examples/tictactoe/ail/app/demo/demo.ai…”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “examples/tictactoe/ail/app/demo/demo.ai…”">

**The screen it ended on**

<img src="final.png" width="480" alt="the spec change: the final screen">
