# PlayAGame · new game

✅ **Holds.** After pressing "New game" on the finished game (X won along the top row), all nine squares are labelled "empty" and the status says "X's turn".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: new game
Given a finished game
When the player presses "New game"
Then every square is empty and the status says "X's turn"
```

**Test data**

- a game won by X: X at row 1 columns 1, 2 and 3; O at the centre and row 3 column 1

**Steps** (6)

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

6. before: click “New game”<br>
   <img src="step-06.png" width="320" alt="step 6: before: click “New game”">

**The screen it ended on**

<img src="final.png" width="480" alt="new game: the final screen">
