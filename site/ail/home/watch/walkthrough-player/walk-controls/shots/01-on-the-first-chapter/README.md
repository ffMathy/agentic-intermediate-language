# WalkControls · on the first chapter

✅ **Holds.** The row shows the buttons "Previous chapter" (text "Previous"), "Play" and "Next chapter" (text "Next"), in that order. "Previous chapter" is marked [disabled] and drawn faded, while "Next chapter" carries no disabled mark.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: on the first chapter
Given the play button reads "Play" on the first of several chapters
Then the buttons "Previous chapter", "Play" and "Next chapter" are shown, in that order
And "Previous chapter" is disabled and "Next chapter" is not
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="on the first chapter: the final screen">
