# PlayAGame · a taken square can't be picked

✅ **Holds.** After X took the center, the square shows as "Row 2, column 2, X" and is disabled. O's click on it could not be carried out, so it was refused. The board is unchanged: X in the center, all eight other squares empty. The status still reads "O's turn".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a taken square can't be picked
Given X has the center square
When O picks the center square
Then nothing changes and the status still says "O's turn"
```

**Test data**

- a Friend game where X took the center square

**Steps** (2)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: click “Row 2, column 2, empty”<br>
   <img src="step-02.png" width="512" alt="step 2: after: click “Row 2, column 2, empty”">

**The screen it ended on**, after: click “Row 2, column 2, X”

<img src="final.png" width="512" alt="a taken square can't be picked: the final screen">
