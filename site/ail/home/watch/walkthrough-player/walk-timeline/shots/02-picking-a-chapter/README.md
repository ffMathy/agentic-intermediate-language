# WalkTimeline · picking a chapter

✅ **Holds.** After one press on "Chapter 3: Three" the page shows a single line, "Asked for: chapter 3", so the timeline asked for the third chapter exactly once.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: picking a chapter
Given the chapters "One", "Two" and "Three"
When the visitor presses "Chapter 3: Three"
Then the timeline asks for the third chapter, once
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: click “Chapter 3: Three”

<img src="final.png" width="512" alt="picking a chapter: the final screen">
