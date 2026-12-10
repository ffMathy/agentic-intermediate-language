# SpecShot · a screenshot is shown

✅ **Holds.** The region named "Screenshot board/board-view/shots/01-a-win.png" holds the img named "Screenshot at the end of the check “a win”", and its caption reads "BoardView · the screen at the end of the check “a win”", so it contains "BoardView".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a screenshot is shown
Given the node "BoardView", the test "a win", the path "board/board-view/shots/01-a-win.png" and an image source
Then the region named "Screenshot board/board-view/shots/01-a-win.png" shows the image named "Screenshot at the end of the check “a win”"
And it contains "BoardView"
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="a screenshot is shown: the final screen">
