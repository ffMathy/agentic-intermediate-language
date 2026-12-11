# WalkControls · on the first chapter

✅ **Holds.** The row shows, from left to right, "Previous chapter" (labelled Previous), "Play" and "Next chapter" (labelled Next). The accessibility tree marks "Previous chapter" [disabled], and it is drawn at reduced opacity. "Next chapter" has no disabled flag and its border is at full strength, so it is enabled.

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

<img src="final.png" width="512" alt="on the first chapter: the final screen">
