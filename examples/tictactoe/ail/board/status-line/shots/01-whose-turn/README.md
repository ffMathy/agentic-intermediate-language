# StatusLine · whose turn

✅ **Holds.** After X took the top-left square it is O's turn, and the status line above the board reads "O's turn".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: whose turn
Given it is O's turn
Then the status reads "O's turn"
```

**Test data**

- a Friend game where X has played the top-left square

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Row 1, column 1, empty”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Row 1, column 1, empty”">

**The screen it ended on**

<img src="final.png" width="480" alt="whose turn: the final screen">
