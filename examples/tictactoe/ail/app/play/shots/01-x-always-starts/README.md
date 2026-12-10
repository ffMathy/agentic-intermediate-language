# PlayAGame · X always starts

✅ **Holds.** After pressing "New game" every square is listed as empty and the status line reads "X's turn".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: X always starts
Given a new game
Then the status says "X's turn"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “New game”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “New game”">

**The screen it ended on**

<img src="final.png" width="480" alt="X always starts: the final screen">
