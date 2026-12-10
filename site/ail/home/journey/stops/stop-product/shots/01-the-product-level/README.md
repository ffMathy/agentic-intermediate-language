# StopProduct · the product level

✅ **Holds.** The second stop (the one the "#stop-2" nav link points to) has the level 3 heading "Product level: each requirement becomes a promise with an owner." The region "Product-level spec excerpt" shows all eleven lines, from "node TicTacToe : system   level: product" to "children  App, BoardKit, Engine, UiKit". Only "4. The computer never loses." and "refined-by: ComputerPlayer" are marked; both are highlighted in yellow on screen.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the product level
Given the page is open
Then the article "stop-2" has the level 3 heading "Product level: each requirement becomes a promise with an owner."
And the region named "Product-level spec excerpt" shows its eleven lines, with claim 4 and "refined-by: ComputerPlayer" highlighted
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Product level: each requirement becomes…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Product level: each requirement becomes…”">

2. before: scroll to “Product-level spec excerpt”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Product-level spec excerpt”">

**The screen it ended on**

<img src="final.png" width="480" alt="the product level: the final screen">
