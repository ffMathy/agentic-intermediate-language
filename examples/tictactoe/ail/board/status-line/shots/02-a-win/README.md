# StatusLine · a win

✅ **Holds.** After X took the top row (r1c1, r1c2, r1c3) the status line reads "X wins!", the top row is highlighted and the board is disabled.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a win
Given X has won
Then the status reads "X wins!"
```

**Test data**

- a Friend game where X took the top row while O took row 2 columns 1 and 2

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

<img src="final.png" width="480" alt="a win: the final screen">
