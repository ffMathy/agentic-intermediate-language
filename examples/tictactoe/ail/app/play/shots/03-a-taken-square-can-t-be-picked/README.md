# PlayAGame · a taken square can't be picked

✅ **Holds.** After X took the centre, the centre square shows "X" and is disabled. O's click on it could not be made (the button is disabled), and the board is unchanged: only the centre holds X, every other square is empty. The status still says "O's turn".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a taken square can't be picked
Given X has the center square
When O picks the center square
Then nothing changes and the status still says "O's turn"
```

**Test data**

- a Friend game where X took the centre square (row 2, column 2)

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Row 2, column 2, empty”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Row 2, column 2, empty”">

2. before: click “Row 2, column 2, X”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Row 2, column 2, X”">

**The screen it ended on**

<img src="final.png" width="480" alt="a taken square can't be picked: the final screen">
