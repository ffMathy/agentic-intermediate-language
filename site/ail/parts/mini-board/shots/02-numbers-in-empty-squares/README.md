# MiniBoard · numbers in empty squares

✅ **Holds.** In the System figure, the board shows X X X in the top row and O O in the middle row. The remaining empty squares show the numbers 5, 6, 7 and 8, and no square shows any other number. The accessibility tree agrees: "X X X O O 5 6 7 8". The "9" in "9 squares, row by row" belongs to the caption below the board, not to the board.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: numbers in empty squares
Given the marks "XXXOO____" and numbers shown
Then the numbers 5, 6, 7 and 8 are drawn, and no other numbers
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “A board goes into the one rule and come…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “A board goes into the one rule and come…”">

**The screen it ended on**

<img src="final.png" width="480" alt="numbers in empty squares: the final screen">
