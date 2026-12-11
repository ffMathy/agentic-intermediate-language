# BoardView · a taken square does nothing

✅ **Holds.** The centre square "Row 2, column 2, X" shows X and is a disabled native button, as the spec's binding says ("disabled when it can't be picked"). Pressing it was refused: the click timed out waiting for the button to be enabled. The page still reports "Asked for: nothing", so nothing was asked.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a taken square does nothing
Given the center square holds X
When the player presses it
Then nothing is asked
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: click “Row 2, column 2, X”

<img src="final.png" width="512" alt="a taken square does nothing: the final screen">
