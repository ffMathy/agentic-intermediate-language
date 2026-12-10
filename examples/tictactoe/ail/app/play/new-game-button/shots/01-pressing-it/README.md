# NewGameButton · pressing it

✅ **Holds.** After a move at row 2, column 2, one press of "New game" left all nine cells empty and the status reads "X's turn": one fresh game, with nothing else reset or skipped.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: pressing it
When the player presses "New game"
Then a new game is asked for, once
```

**Test data**

- a game where X had played the centre (row 2, column 2)

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Row 2, column 2, empty”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Row 2, column 2, empty”">

2. before: click “New game”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “New game”">

**The screen it ended on**

<img src="final.png" width="480" alt="pressing it: the final screen">
