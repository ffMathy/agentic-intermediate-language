# Button · pressing

✅ **Holds.** Before the press the board had X at row 1 column 1 and O at row 2 column 2. After one press of "New game" all nine cells read "empty" and the status says "X's turn", so the new-game action ran. A duplicate run would leave the same screen, so this shows it ran but cannot fully confirm it ran only once.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: pressing
Given a button showing "New game"
When it is pressed
Then its action runs once
```

**Test data**

- a game in Play mode against a Friend with X at row 1 column 1 and O at row 2 column 2, before pressing New game

**Steps** (3)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Row 1, column 1, empty”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Row 1, column 1, empty”">

2. before: click “Row 2, column 2, empty”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Row 2, column 2, empty”">

3. before: click “New game”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “New game”">

**The screen it ended on**

<img src="final.png" width="480" alt="pressing: the final screen">
