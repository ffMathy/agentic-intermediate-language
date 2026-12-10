# WalkCaption · a branch chapter

✅ **Holds.** The part shows the paragraph "Chapter 7 of 10 · a branch off the main path", then a level 3 heading "Branch: the spec must decide", with the paragraph "Suppose only what had changed." directly under it.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a branch chapter
Given chapter 7 of 10, a branch, titled "Branch: the spec must decide" with the caption "Suppose only what had changed."
Then "Chapter 7 of 10 · a branch off the main path" is shown
And the level 3 heading reads "Branch: the spec must decide", with "Suppose only what had changed." under it
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="a branch chapter: the final screen">
