# SpecBrowser · the demo's spec is shown first

✅ **Holds.** The "Tic-Tac-Toe demo" project button is shown as picked (raised background, bright text, while "This website" stays muted). "tictactoe.ail.md" is highlighted as picked in the file list. The region "Source of tictactoe.ail.md" opens with "# Tic-Tac-Toe" followed by "The whole product, specified as an AIL tree."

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “Browse the specs”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “Browse the specs”">

**The screen it ended on**, after: scroll to “Source of tictactoe.ail.md”

<img src="final.png" width="512" alt="the demo's spec is shown first: the final screen">
