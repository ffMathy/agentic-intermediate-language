# WalkTimeline · the chapters

✅ **Holds.** The accessibility tree shows a list named "Chapters" with the buttons "Chapter 1: One", "Chapter 2: Two" and "Chapter 3: Three", in that order. On screen, One's bar is fully filled, Two's is half filled and Three's is empty, so only "Chapter 2: Two" renders as current. The tree doesn't list aria-current, so the current-step check is judged from the rendering, not the attribute itself.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the chapters
Given the chapters "One" of 6 seconds, "Two" of 9 seconds and "Three" of 9 seconds, with "Two" current and half played
Then the list named "Chapters" has the buttons "Chapter 1: One", "Chapter 2: Two" and "Chapter 3: Three", in that order
And only "Chapter 2: Two" is the current step
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="the chapters: the final screen">
