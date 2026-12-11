# PlayAGame · new game

✅ **Holds.** After "New game" was pressed on a finished game, all nine squares read "empty" in the accessibility tree and on screen. The status line says "X's turn".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: new game
Given a finished game
When the player presses "New game"
Then every square is empty and the status says "X's turn"
```

**Test data**

- a finished game where X won the top row (X: r1c1, r1c2, r1c3; O: r2c1, r2c2)

**Steps** (6)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: click “Row 1, column 1, empty”<br>
   <img src="step-02.png" width="512" alt="step 2: after: click “Row 1, column 1, empty”">

3. after: click “Row 2, column 1, empty”<br>
   <img src="step-03.png" width="512" alt="step 3: after: click “Row 2, column 1, empty”">

4. after: click “Row 1, column 2, empty”<br>
   <img src="step-04.png" width="512" alt="step 4: after: click “Row 1, column 2, empty”">

5. after: click “Row 2, column 2, empty”<br>
   <img src="step-05.png" width="512" alt="step 5: after: click “Row 2, column 2, empty”">

6. after: click “Row 1, column 3, empty”<br>
   <img src="step-06.png" width="512" alt="step 6: after: click “Row 1, column 3, empty”">

**The screen it ended on**, after: click “New game”

<img src="final.png" width="512" alt="new game: the final screen">
