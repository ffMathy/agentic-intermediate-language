# SpecBrowser · a screenshot beside its spec

✅ **Holds.** In the spec browser, "final.png" under "board/board-view/shots/01-picking-an-empty-square/" is highlighted as picked. Instead of an editor, the browser shows the screenshot image itself, with the caption "BoardView · the screen at the end of the check “picking an empty square”". The step that scrolled to the image named "Screenshot at the end of the check “picking an empty square”" found it in this browser. In the file list, "board-view.ail.md" under "board/board-view/" comes first, followed by the folder "board/board-view/shots/01-picking-an-empty-square/" and its final.png.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a screenshot beside its spec
Given the page is open
When the visitor picks the file "board/board-view/shots/01-picking-an-empty-square/final.png"
Then that file is shown as picked
And the image named "Screenshot at the end of the check “picking an empty square”" is shown
And the folder "board/board-view/shots/" is listed after the file "board/board-view/board-view.ail.md"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (4)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “Browse the specs”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “Browse the specs”">

3. after: scroll to “Source of tictactoe.ail.md”<br>
   <img src="step-03.png" width="512" alt="step 3: after: scroll to “Source of tictactoe.ail.md”">

4. after: click “board/board-view/shots/01-picking-an-em…”<br>
   <img src="step-04.png" width="512" alt="step 4: after: click “board/board-view/shots/01-picking-an-em…”">

**The screen it ended on**, after: scroll to “Screenshot at the end of the check “pic…”

<img src="final.png" width="512" alt="a screenshot beside its spec: the final screen">
