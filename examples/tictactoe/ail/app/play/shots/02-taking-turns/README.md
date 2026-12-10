# PlayAGame · taking turns

✅ **Holds.** After X picked the centre square, it shows "X" (its accessible name is "Row 2, column 2, X") and the status line says "O's turn". Every other square is still empty.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: taking turns
Given a new game
When X picks the center square
Then the center square shows X
And the status says "O's turn"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Row 2, column 2, empty”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Row 2, column 2, empty”">

**The screen it ended on**

<img src="final.png" width="480" alt="taking turns: the final screen">
