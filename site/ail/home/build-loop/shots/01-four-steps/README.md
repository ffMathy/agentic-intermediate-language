# BuildLoop · four steps

✅ **Holds.** In the How it builds section (id "loop"), the steps read "Write", "Build", "Check" and "Ask" from left to right, and the step titles were seen in the same order on the earlier scroll. The STOP box's note reads "Example question. In the real Tic-Tac-Toe spec the answer is already written down: “New game” keeps the opponent you chose (see the GameReducer node).", so both "Example question." and "(see the GameReducer node)" are shown.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: four steps
Given the page is open
Then the section with the id "loop" lists the steps "Write", "Build", "Check" and "Ask", in that order
And it shows the text "Example question."
And it shows the text "(see the GameReducer node)"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “How a spec becomes code you can trust”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “How a spec becomes code you can trust”">

2. before: scroll to “Example question.”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Example question.”">

**The screen it ended on**

<img src="final.png" width="480" alt="four steps: the final screen">
