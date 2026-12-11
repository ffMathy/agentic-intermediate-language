# GetStarted · what to do next

✅ **Holds.** The heading "Start in two minutes" is followed by the lead "Install it, then describe a feature in plain words. You get a spec you can review, and code that is checked against it." Under the cards, "Read the Tic-Tac-Toe spec" comes first and opened the repo's examples/tictactoe folder. "View on GitHub ↗" comes after it and opened the repository root, github.com/ffMathy/agentic-intermediate-language, as shown now.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: what to do next
Given the page is open
Then the heading "Start in two minutes" is followed by the lead "Install it, then describe a feature in plain words. You get a spec you can review, and code that is checked against it."
And under the cards, the link "Read the Tic-Tac-Toe spec" leads to the example's spec folder and the link "View on GitHub ↗" leads to the repository, in that order
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (6)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “Start in two minutes”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “Start in two minutes”">

3. after: scroll to “Read the Tic-Tac-Toe spec”<br>
   <img src="step-03.png" width="512" alt="step 3: after: scroll to “Read the Tic-Tac-Toe spec”">

4. after: click “Read the Tic-Tac-Toe spec”<br>
   <img src="step-04.png" width="512" alt="step 4: after: click “Read the Tic-Tac-Toe spec”">

5. after: go to http://localhost:4175/#start<br>
   <img src="step-05.png" width="512" alt="step 5: after: go to http://localhost:4175/#start">

6. after: scroll to “Read the Tic-Tac-Toe spec”<br>
   <img src="step-06.png" width="512" alt="step 6: after: scroll to “Read the Tic-Tac-Toe spec”">

**The screen it ended on**, after: click “View on GitHub ↗”

<img src="final.png" width="512" alt="what to do next: the final screen">
