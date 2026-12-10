# SpecBrowser · picking another file

✅ **Holds.** it held when it was last performed

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: picking another file
Given the page is open
When the visitor picks the file "board/board-view/board-view.ail.md"
Then "board/board-view/board-view.ail.md" is shown as picked and "tictactoe.ail.md" is not
And the region named "Source of board/board-view/board-view.ail.md" contains "node BoardView : view"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “board/board-view/board-view.ail.md”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “board/board-view/board-view.ail.md”">

**The screen it ended on**

<img src="final.png" width="480" alt="picking another file: the final screen">
