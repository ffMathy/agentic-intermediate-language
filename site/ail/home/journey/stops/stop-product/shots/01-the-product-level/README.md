# StopProduct · the product level

✅ **Holds.** The second stop's article (the target of the '2 Product' link, #stop-2) has the level 3 heading "Product level: each requirement becomes a promise with an owner." Its region "Product-level spec excerpt" shows the eleven lines, from "node TicTacToe : system level: 1-product" through "children App, BoardKit, Engine, UiKit". The only marks are "4. The computer never loses." and "refined-by: ComputerPlayer", both visibly highlighted.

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “Product level: each requirement becomes…”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “Product level: each requirement becomes…”">

**The screen it ended on**, after: scroll to “Product-level spec excerpt”

<img src="final.png" width="512" alt="the product level: the final screen">
