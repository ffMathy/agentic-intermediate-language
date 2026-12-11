# WalkTimeline · the chapters

✅ **Holds.** The list named "Chapters" holds three buttons in order: "Chapter 1: One", "Chapter 2: Two", "Chapter 3: Three". The tree doesn't show aria-current, so I judged the current step from the bars. Only Two's bar is part-filled (about half); One's is fully filled and Three's is empty. That fits Two being the only current chapter. Outside this scenario: Two's title looks lighter than the others, while the spec asks for weight 700 and the text color on the current title.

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

<img src="final.png" width="512" alt="the chapters: the final screen">
