# StopSystem · the system level

✅ **Holds.** The fourth article in the journey list (the one the "4 System" link points to as #stop-4) has the level 3 heading "System level: the promise becomes an algorithm and a proof." The region "System-level spec excerpt" shows all fifteen lines, from "node ComputerPlayer : fn   level: 3-system   @ai" through "and assert that no game ends in a win for X". "never loses" is highlighted in yellow in the why line, the because line and the verify line. The invariant "no game against choose ends in a win for the other player" is also highlighted, both on screen and as marks in the tree.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the system level
Given the page is open
Then the article "stop-4" has the level 3 heading "System level: the promise becomes an algorithm and a proof."
And the region named "System-level spec excerpt" shows its fifteen lines, with "never loses" and the invariant highlighted
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “System level: the promise becomes an al…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “System level: the promise becomes an al…”">

2. before: scroll to “System-level spec excerpt”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “System-level spec excerpt”">

**The screen it ended on**

<img src="final.png" width="480" alt="the system level: the final screen">
