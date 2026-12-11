# WalkInset · nothing

✅ **Holds.** After waiting, the parts site page for the inset of kind none is blank and its accessibility tree is empty: nothing is shown, as the scenario says.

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: wait 1.5 s

<img src="final.png" width="512" alt="nothing: the final screen">
