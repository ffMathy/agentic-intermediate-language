# App · switching back starts a new game

✅ **Holds.** After picking Watch and then Play, all nine squares on the board read "empty" and the status says "X's turn". Play is checked in Mode.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: switching back starts a new game
Given a game in progress
When the viewer picks "Watch" and then "Play"
Then every square is empty and the status says "X's turn"
```

**Test data**

- a Friend game in progress: X in the centre, O in the top-left square

**Steps** (4)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: click “Row 2, column 2, empty”<br>
   <img src="step-02.png" width="512" alt="step 2: after: click “Row 2, column 2, empty”">

3. after: click “Row 1, column 1, empty”<br>
   <img src="step-03.png" width="512" alt="step 3: after: click “Row 1, column 1, empty”">

4. after: click “Watch”<br>
   <img src="step-04.png" width="512" alt="step 4: after: click “Watch”">

**The screen it ended on**, after: click “Play”

<img src="final.png" width="512" alt="switching back starts a new game: the final screen">
