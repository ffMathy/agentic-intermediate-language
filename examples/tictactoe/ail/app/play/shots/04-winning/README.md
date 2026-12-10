# PlayAGame · winning

✅ **Holds.** After X picked the top-right square, the status says "X wins!". The three top-row squares (X, X, X) are highlighted yellow. Every square button in the Board grid is now [disabled], including the empty ones, so no more squares can be picked.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: winning
Given X has the top-left and top-middle squares, O has the center and bottom-left squares, and it is X's turn
When X picks the top-right square
Then the status says "X wins!"
And the top row is highlighted
And no more squares can be picked
```

**Test data**

- a Friend game where X took top-left and top-middle while O took the centre and bottom-left, then X took top-right

**Steps** (5)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Row 1, column 1, empty”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Row 1, column 1, empty”">

2. before: click “Row 2, column 2, empty”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Row 2, column 2, empty”">

3. before: click “Row 1, column 2, empty”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “Row 1, column 2, empty”">

4. before: click “Row 3, column 1, empty”<br>
   <img src="step-04.png" width="320" alt="step 4: before: click “Row 3, column 1, empty”">

5. before: click “Row 1, column 3, empty”<br>
   <img src="step-05.png" width="320" alt="step 5: before: click “Row 1, column 3, empty”">

**The screen it ended on**

<img src="final.png" width="480" alt="winning: the final screen">
