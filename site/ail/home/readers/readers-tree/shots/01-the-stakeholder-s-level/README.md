# ReadersTree · the stakeholder's level

✅ **Holds.** With the "Stakeholder" tab picked, the image named "The Tic-Tac-Toe spec tree, with the level written for the stakeholder highlighted" is shown (the scroll to it by that name matched). In the wide tree only "TicTacToe" is drawn lit, in solid green with bold light text; all other twelve nodes are dashed and muted. Under the tree it says "Simplified: the six parts inside BoardKit and UiKit are not drawn."

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the stakeholder's level
Given the reader "stakeholder"
Then an image named "The Tic-Tac-Toe spec tree, with the level written for the stakeholder highlighted" is shown
And only the node "TicTacToe" is drawn highlighted in the wide tree
And the text "Simplified: the six parts inside BoardKit and UiKit are not drawn." is shown
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (3)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Four readers”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Four readers”">

2. before: scroll to “The Tic-Tac-Toe spec tree, with the lev…”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “The Tic-Tac-Toe spec tree, with the lev…”">

3. before: scroll to “The Tic-Tac-Toe spec tree, with the lev…”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “The Tic-Tac-Toe spec tree, with the lev…”">

**The screen it ended on**

<img src="final.png" width="480" alt="the stakeholder's level: the final screen">
