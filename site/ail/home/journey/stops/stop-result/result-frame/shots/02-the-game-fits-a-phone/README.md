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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: make the window 375 × 740<br>
   <img src="step-02.png" width="188" alt="step 2: after: make the window 375 × 740">

3. after: click “Try to beat the computer ↓”<br>
   <img src="step-03.png" width="188" alt="step 3: after: click “Try to beat the computer ↓”">

4. after: scroll to “Open the game full screen ↗”<br>
   <img src="step-04.png" width="188" alt="step 4: after: scroll to “Open the game full screen ↗”">

5. after: scroll to “Pick “Computer”, then play as X”<br>
   <img src="step-05.png" width="188" alt="step 5: after: scroll to “Pick “Computer”, then play as X”">

6. after: scroll to “Open the game full screen ↗”<br>
   <img src="step-06.png" width="188" alt="step 6: after: scroll to “Open the game full screen ↗”">

7. after: scroll to “Pick “Computer”, then play as X”<br>
   <img src="step-07.png" width="188" alt="step 7: after: scroll to “Pick “Computer”, then play as X”">

**The screen it ended on**, after: make the window 375 × 1000

<img src="final.png" width="188" alt="the game fits a phone: the final screen">
