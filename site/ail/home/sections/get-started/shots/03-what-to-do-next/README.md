# GetStarted · what to do next

✅ **Holds.** The heading "Start in two minutes" is followed by the lead "Install it, then describe a feature in plain words. You get a spec you can review, and code that is checked against it." Under the cards, "Read the Tic-Tac-Toe spec" comes first and opened github.com/ffMathy/agentic-intermediate-language/tree/main/examples/tictactoe, the example's spec folder. "View on GitHub ↗" comes right after it and opened https://github.com/ffMathy/agentic-intermediate-language, the repository.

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

**Steps** (7)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Start in two minutes”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Start in two minutes”">

2. before: scroll to “Read the Tic-Tac-Toe spec”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Read the Tic-Tac-Toe spec”">

3. before: click “Read the Tic-Tac-Toe spec”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “Read the Tic-Tac-Toe spec”">

4. before: go to /<br>
   <img src="step-04.png" width="320" alt="step 4: before: go to /">

5. before: scroll to “Read the Tic-Tac-Toe spec”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “Read the Tic-Tac-Toe spec”">

6. before: press Tab on “Read the Tic-Tac-Toe spec”<br>
   <img src="step-06.png" width="320" alt="step 6: before: press Tab on “Read the Tic-Tac-Toe spec”">

7. before: press Enter on “View on GitHub ↗”<br>
   <img src="step-07.png" width="320" alt="step 7: before: press Enter on “View on GitHub ↗”">

**The screen it ended on**

<img src="final.png" width="480" alt="what to do next: the final screen">
