# BoardView · the winning line stands out

✅ **Holds.** Status reads "X wins!"; only the three top-row squares (all X) have the yellow highlight background while the rest stay grey, and every square button, including the empty ones, is disabled.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the winning line stands out
Given X has won with the top row
Then exactly the three top-row squares are highlighted
And no square can be picked
```

**Test data**

- a Play/Friend game: X r1c1, O r2c1, X r1c2, O r2c2, X r1c3 — X wins with the top row

**Steps** (5)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Row 1, column 1, empty”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Row 1, column 1, empty”">

2. before: click “Row 2, column 1, empty”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Row 2, column 1, empty”">

3. before: click “Row 1, column 2, empty”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “Row 1, column 2, empty”">

4. before: click “Row 2, column 2, empty”<br>
   <img src="step-04.png" width="320" alt="step 4: before: click “Row 2, column 2, empty”">

5. before: click “Row 1, column 3, empty”<br>
   <img src="step-05.png" width="320" alt="step 5: before: click “Row 1, column 3, empty”">

**The screen it ended on**

<img src="final.png" width="480" alt="the winning line stands out: the final screen">
