# NewGameButton · pressing it

✅ **Holds.** After one press of "New game" the page shows "Asked for: new game × 1": a new game was asked for, once.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: pressing it
When the player presses "New game"
Then a new game is asked for, once
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “New game”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “New game”">

**The screen it ended on**

<img src="final.png" width="480" alt="pressing it: the final screen">
