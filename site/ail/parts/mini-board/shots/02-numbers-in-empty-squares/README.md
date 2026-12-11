# MiniBoard · numbers in empty squares

✅ **Holds.** With marks "XXXOO____" the board shows X X X on the top row, O O on the middle row with 5 in its last square, and 6, 7, 8 on the bottom row. The tree reads "X X X O O 5 6 7 8": the numbers 5, 6, 7 and 8 are drawn and no others.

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: make the window 1024 × 1100

<img src="final.png" width="512" alt="numbers in empty squares: the final screen">
