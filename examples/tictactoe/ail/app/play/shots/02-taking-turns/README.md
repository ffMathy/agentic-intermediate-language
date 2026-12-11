# PlayAGame · taking turns

✅ **Holds.** After X picked the center square, the board's 'Row 2, column 2' shows X (all other squares empty) and the status line says "O's turn".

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: click “Row 2, column 2, empty”

<img src="final.png" width="512" alt="taking turns: the final screen">
