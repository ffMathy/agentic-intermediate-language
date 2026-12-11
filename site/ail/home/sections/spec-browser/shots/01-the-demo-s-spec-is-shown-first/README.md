# SpecBrowser · the demo's spec is shown first

✅ **Holds.** In the spec browser, the "Tic-Tac-Toe demo" project button has the picked style (filled background, bright text) and "This website" does not. The file list highlights "tictactoe.ail.md" with an accent bar. The region "Source of tictactoe.ail.md" shows line 1 "# Tic-Tac-Toe", and its first text after the blank line is "The whole product, specified as an AIL tree."

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the demo's spec is shown first
Given the page is open
Then the project "Tic-Tac-Toe demo" is shown as picked
And the file "tictactoe.ail.md" is shown as picked
And the region named "Source of tictactoe.ail.md" starts with the lines "# Tic-Tac-Toe" and "The whole product, specified as an AIL tree."
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Browse the specs”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Browse the specs”">

2. before: scroll to “Source of tictactoe.ail.md”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Source of tictactoe.ail.md”">

**The screen it ended on**

<img src="final.png" width="480" alt="the demo's spec is shown first: the final screen">
