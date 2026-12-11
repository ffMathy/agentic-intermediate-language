# ResultFrame · the game fits a phone

✅ **Holds.** At 375px wide the dark frame shows the whole game. The status line "X's turn", all three columns of the 3×3 board and the "New game" button sit fully inside the frame, with space on both sides. The Play/Watch and Friend/Computer controls are not cut off either.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the game fits a phone
Given the viewport is 375px wide
When the stop is shown
Then the dark frame shows the whole game, its board and its status line included, with nothing cut off at its sides
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (7)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: make the window 375 × 740<br>
   <img src="step-01.png" width="320" alt="step 1: before: make the window 375 × 740">

2. before: click “Try to beat the computer ↓”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Try to beat the computer ↓”">

3. before: scroll to “Open the game full screen ↗”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “Open the game full screen ↗”">

4. before: scroll to “Pick “Computer”, then play as X”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “Pick “Computer”, then play as X”">

5. before: scroll to “Open the game full screen ↗”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “Open the game full screen ↗”">

6. before: scroll to “Pick “Computer”, then play as X”<br>
   <img src="step-06.png" width="320" alt="step 6: before: scroll to “Pick “Computer”, then play as X”">

7. before: make the window 375 × 1000<br>
   <img src="step-07.png" width="320" alt="step 7: before: make the window 375 × 1000">

**The screen it ended on**

<img src="final.png" width="480" alt="the game fits a phone: the final screen">
