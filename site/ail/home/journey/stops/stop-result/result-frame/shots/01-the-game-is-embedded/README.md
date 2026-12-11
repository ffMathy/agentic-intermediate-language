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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: click “7 Play”<br>
   <img src="step-02.png" width="512" alt="step 2: after: click “7 Play”">

3. after: scroll to “Open the game full screen ↗”<br>
   <img src="step-03.png" width="512" alt="step 3: after: scroll to “Open the game full screen ↗”">

4. after: scroll to “Pick “Computer”, then play as X”<br>
   <img src="step-04.png" width="512" alt="step 4: after: scroll to “Pick “Computer”, then play as X”">

5. after: scroll to “Open the game full screen ↗”<br>
   <img src="step-05.png" width="512" alt="step 5: after: scroll to “Open the game full screen ↗”">

6. after: scroll to “Pick “Computer”, then play as X”<br>
   <img src="step-06.png" width="512" alt="step 6: after: scroll to “Pick “Computer”, then play as X”">

**The screen it ended on**, after: click “Open the game full screen ↗”

<img src="final.png" width="512" alt="the game is embedded: the final screen">
