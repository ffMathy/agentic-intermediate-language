# BoardView · a taken square does nothing

✅ **Holds.** The center square shows X and its button "Row 2, column 2, X" is disabled, so the click on it timed out and did nothing. Afterwards the status still says "O's turn", the center still shows one X and the other eight squares are still empty. No mark was placed and nothing was asked.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a taken square does nothing
Given the center square holds X
When the player presses it
Then nothing is asked
```

**Test data**

- a Friend game where X took the center square (row 2, column 2)

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Row 2, column 2, empty”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Row 2, column 2, empty”">

2. before: click “Row 2, column 2, X”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Row 2, column 2, X”">

**The screen it ended on**

<img src="final.png" width="480" alt="a taken square does nothing: the final screen">
