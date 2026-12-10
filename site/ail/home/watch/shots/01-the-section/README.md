# WatchSection · the section

✅ **Holds.** Opening /#watch scrolls straight to this section, so it carries the id "watch". Its heading "Watch AIL build, and adopt" is a section heading styled like the page's other level-2 headings (e.g. "Follow one sentence all the way down" [level=2]), though the cut-short tree did not show its own level. The eyebrow "SEE IT RUN" is shown directly above it.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the section
Given the page is open
Then the section with the id "watch" has the level 2 heading "Watch AIL build, and adopt"
And "SEE IT RUN" is shown above the heading
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Watch AIL build, and adopt”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Watch AIL build, and adopt”">

2. before: go to /#watch<br>
   <img src="step-02.png" width="320" alt="step 2: before: go to /#watch">

**The screen it ended on**

<img src="final.png" width="480" alt="the section: the final screen">
