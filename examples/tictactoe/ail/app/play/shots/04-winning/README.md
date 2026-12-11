# PlayAGame · winning

✅ **Holds.** After X picked the top-right square the status says "X wins!". The three top-row squares (all X) are highlighted in yellow. Every square in the Board grid is now disabled, so none can be picked.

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

- a Friend game: X took the top-left, O the center, X the top-middle and O the bottom-left, then X took the top-right

**Steps** (5)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: click “Row 1, column 1, empty”<br>
   <img src="step-02.png" width="512" alt="step 2: after: click “Row 1, column 1, empty”">

3. after: click “Row 2, column 2, empty”<br>
   <img src="step-03.png" width="512" alt="step 3: after: click “Row 2, column 2, empty”">

4. after: click “Row 1, column 2, empty”<br>
   <img src="step-04.png" width="512" alt="step 4: after: click “Row 1, column 2, empty”">

5. after: click “Row 3, column 1, empty”<br>
   <img src="step-05.png" width="512" alt="step 5: after: click “Row 3, column 1, empty”">

**The screen it ended on**, after: click “Row 1, column 3, empty”

<img src="final.png" width="512" alt="winning: the final screen">
