# BoardView · picking an empty square

✅ **Holds.** In Play mode against a Friend, on a board where every other square is still empty, pressing "Row 2, column 2, empty" placed the mark there. That square is now "Row 2, column 2, X" and disabled, and the status reads "O's turn". So the board asked to place the current mark on square 4 and the game accepted it.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: picking an empty square
Given an empty board while playing
When the player presses the square in row 2, column 2
Then the board asks to place a mark on square 4
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Row 2, column 2, empty”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Row 2, column 2, empty”">

**The screen it ended on**

<img src="final.png" width="480" alt="picking an empty square: the final screen">
