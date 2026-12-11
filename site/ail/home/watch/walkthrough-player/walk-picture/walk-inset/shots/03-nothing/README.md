# WalkInset · nothing

✅ **Holds.** The parts page for an inset of kind none stays blank after waiting a second. The screenshot is an empty background and the accessibility tree is empty: no label, no lines, no image. Nothing is shown.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: nothing
Given an inset of kind none
Then nothing is shown
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: wait 1 s<br>
   <img src="step-01.png" width="320" alt="step 1: before: wait 1 s">

**The screen it ended on**

<img src="final.png" width="480" alt="nothing: the final screen">
