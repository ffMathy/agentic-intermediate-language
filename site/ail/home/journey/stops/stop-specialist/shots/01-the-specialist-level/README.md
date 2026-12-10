# StopSpecialist · the specialist level

✅ **Holds.** Clicking the "5 Specialist" stop link landed on #stop-5. That article (depth 4, SPECIALIST chip) has the level 3 heading "Specialist level: the promise becomes an algorithm and a proof." Its region "Specialist-level spec excerpt" shows all fifteen lines, from "node ComputerPlayer : fn level: specialist @ai" to "and assert that no game ends in a win for X". "never loses" is highlighted as a mark, and so is the invariant "no game against choose ends in a win for the other player".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the specialist level
Given the page is open
Then the article "stop-5" has the level 3 heading "Specialist level: the promise becomes an algorithm and a proof."
And the region named "Specialist-level spec excerpt" shows its fifteen lines, with "never loses" and the invariant highlighted
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (3)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Specialist level: the promise becomes a…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Specialist level: the promise becomes a…”">

2. before: click “5 Specialist”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “5 Specialist”">

3. before: scroll to “Specialist-level spec excerpt”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “Specialist-level spec excerpt”">

**The screen it ended on**

<img src="final.png" width="480" alt="the specialist level: the final screen">
