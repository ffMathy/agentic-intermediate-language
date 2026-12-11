# ResultFrame · the game is embedded

✅ **Holds.** At stop 7 the hint reads "Pick “Computer”, then play as X" and the dark frame holds the live Tic-Tac-Toe game. Clicking "Open the game full screen ↗" opened http://localhost:4175/demo/, the same game page, with its "Mode" radiogroup (Play/Watch), its "Board" grid of 9 squares and the status "X's turn".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the game is embedded
Given the stop is shown
Then the dark frame shows the live Tic-Tac-Toe game, the page at "./demo/", with its board and its "Mode" control
And the link "Open the game full screen ↗" leads to "./demo/"
And the hint reads "Pick “Computer”, then play as X"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (6)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “7 Play”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “7 Play”">

2. before: scroll to “Open the game full screen ↗”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Open the game full screen ↗”">

3. before: scroll to “Pick “Computer”, then play as X”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “Pick “Computer”, then play as X”">

4. before: scroll to “Open the game full screen ↗”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “Open the game full screen ↗”">

5. before: scroll to “Pick “Computer”, then play as X”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “Pick “Computer”, then play as X”">

6. before: click “Open the game full screen ↗”<br>
   <img src="step-06.png" width="320" alt="step 6: before: click “Open the game full screen ↗”">

**The screen it ended on**

<img src="final.png" width="480" alt="the game is embedded: the final screen">
