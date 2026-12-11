# WalkInset · nothing

✅ **Holds.** On the parts site's 'nothing' page the part renders nothing: the screen is blank and the accessibility tree is empty. The same site rendered the card scenario, so the blank page is not a loading failure.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: nothing
Given an inset of kind none
Then nothing is shown
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: go to /home/watch/walkthrough-player/walk-picture/walk-inset/a-card<br>
   <img src="step-01.png" width="320" alt="step 1: before: go to /home/watch/walkthrough-player/walk-picture/walk-inset/a-card">

2. before: go to /home/watch/walkthrough-player/walk-picture/walk-inset/nothing<br>
   <img src="step-02.png" width="320" alt="step 2: before: go to /home/watch/walkthrough-player/walk-picture/walk-inset/nothing">

**The screen it ended on**

<img src="final.png" width="480" alt="nothing: the final screen">
