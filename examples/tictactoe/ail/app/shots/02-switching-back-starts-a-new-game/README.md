# App · switching back starts a new game

✅ **Holds.** After picking "Watch" and then "Play", the Play area is shown again. All nine squares are labelled "empty" (the X placed in the centre is gone) and the status says "X's turn".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: switching back starts a new game
Given a game in progress
When the viewer picks "Watch" and then "Play"
Then every square is empty and the status says "X's turn"
```

**Test data**

- a game in progress where X took the centre square (row 2, column 2)

**Steps** (3)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Row 2, column 2, empty”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Row 2, column 2, empty”">

2. before: click “Watch”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Watch”">

3. before: click “Play”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “Play”">

**The screen it ended on**

<img src="final.png" width="480" alt="switching back starts a new game: the final screen">
