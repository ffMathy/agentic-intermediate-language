# SpecBrowser · a screenshot beside its spec

✅ **Holds.** After picking board/board-view/shots/01-picking-an-empty-square/final.png, that final.png entry is highlighted as picked in the file list. The editor area shows the screenshot image itself, with the caption "BoardView · the screen at the end of the check “picking an empty square”". Scrolling to the element named "Screenshot at the end of the check “picking an empty square”" landed on this image. In the list, board/board-view/board-view.ail.md comes first, then the folder board/board-view/shots/01-picking-an-empty-square/ after it.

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

**Steps** (5)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Browse the specs”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Browse the specs”">

2. before: scroll to “the language definition”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “the language definition”">

3. before: scroll to “Browse the specs”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “Browse the specs”">

4. before: click “board/board-view/shots/01-picking-an-em…”<br>
   <img src="step-04.png" width="320" alt="step 4: before: click “board/board-view/shots/01-picking-an-em…”">

5. before: scroll to “Screenshot at the end of the check “pic…”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “Screenshot at the end of the check “pic…”">

**The screen it ended on**

<img src="final.png" width="480" alt="a screenshot beside its spec: the final screen">
