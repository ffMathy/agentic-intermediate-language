# WalkTimeline · picking a chapter

✅ **Holds.** After one press on "Chapter 3: Three" the page shows a single report, "Asked for: chapter 3": the timeline asked for the third chapter, and only once.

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

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Chapter 3: Three”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Chapter 3: Three”">

**The screen it ended on**

<img src="final.png" width="480" alt="picking a chapter: the final screen">
