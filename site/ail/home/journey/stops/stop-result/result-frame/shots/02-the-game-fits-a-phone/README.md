# ResultFrame · the game fits a phone

✅ **Holds.** At 375px wide, the dark frame shows the whole game with nothing cut off at either side. This screen shows the Play/Watch and Friend/Computer controls, the status line "X's turn" and all three board columns inside the frame. Scrolling to the bottom of the frame earlier showed the whole board, with no side clipped.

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

2. before: click “7 Play”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “7 Play”">

3. before: scroll to “Pick “Computer”, then play as X”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “Pick “Computer”, then play as X”">

4. before: scroll to “Open the game full screen ↗”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “Open the game full screen ↗”">

5. before: scroll to “Pick “Computer”, then play as X”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “Pick “Computer”, then play as X”">

6. before: scroll to “Open the game full screen ↗”<br>
   <img src="step-06.png" width="320" alt="step 6: before: scroll to “Open the game full screen ↗”">

7. before: scroll to “Pick “Computer”, then play as X”<br>
   <img src="step-07.png" width="320" alt="step 7: before: scroll to “Pick “Computer”, then play as X”">

**The screen it ended on**

<img src="final.png" width="480" alt="the game fits a phone: the final screen">
