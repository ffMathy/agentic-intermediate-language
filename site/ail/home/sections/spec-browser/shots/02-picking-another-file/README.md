# SpecBrowser · picking another file

✅ **Holds.** After picking board/board-view/board-view.ail.md it was shown highlighted as picked in the file list, and the region named "Source of board/board-view/board-view.ail.md" shows line 4 "node BoardView : view". Scrolled back to the top of the file list, "tictactoe.ail.md" has no picked highlight: it has the same plain styling as the other unpicked files.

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

**Steps** (5)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Browse the specs”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Browse the specs”">

2. before: scroll to “Browse the specs”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Browse the specs”">

3. before: scroll to “Source of tictactoe.ail.md”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “Source of tictactoe.ail.md”">

4. before: click “board-view.ail.md”<br>
   <img src="step-04.png" width="320" alt="step 4: before: click “board-view.ail.md”">

5. before: scroll to “tictactoe.ail.md”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “tictactoe.ail.md”">

**The screen it ended on**

<img src="final.png" width="480" alt="picking another file: the final screen">
