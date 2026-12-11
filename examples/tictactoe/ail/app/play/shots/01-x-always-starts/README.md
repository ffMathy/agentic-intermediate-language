# PlayAGame · X always starts

✅ **Holds.** After pressing "New game", all nine squares are empty and the status line says "X's turn".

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: click “New game”

<img src="final.png" width="512" alt="X always starts: the final screen">
