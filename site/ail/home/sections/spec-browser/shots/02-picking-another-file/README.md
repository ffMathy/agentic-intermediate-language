# SpecBrowser · picking another file

✅ **Holds.** After picking board/board-view/board-view.ail.md, the tree highlights 'board-view.ail.md' (under board/board-view/) as the only picked file, so tictactoe.ail.md is not picked. The region named 'Source of board/board-view/board-view.ail.md' exists (scrolling to it by that name worked) and its editor shows '# Board view' followed by 'node BoardView : view   level: 2-experience'.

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

**Steps** (4)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “Browse the specs”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “Browse the specs”">

3. after: click “board-view.ail.md”<br>
   <img src="step-03.png" width="512" alt="step 3: after: click “board-view.ail.md”">

4. after: scroll to “tictactoe.ail.md”<br>
   <img src="step-04.png" width="512" alt="step 4: after: scroll to “tictactoe.ail.md”">

**The screen it ended on**, after: scroll to “board-view.ail.md”

<img src="final.png" width="512" alt="picking another file: the final screen">
