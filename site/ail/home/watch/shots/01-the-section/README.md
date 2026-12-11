# WatchSection · the section

✅ **Holds.** Following the "Watch it work" link (#watch) brings up the section. It shows the eyebrow "SEE IT RUN" directly above the heading "Watch AIL build, and adopt", which is styled like the page's other level 2 section headings. Below them are the lead sentence and the walkthrough player. The accessibility tree was cut off before this section, so the heading level was judged from how it looks.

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

1. before: click “Watch it work”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Watch it work”">

2. before: scroll to “Watch AIL build, and adopt”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Watch AIL build, and adopt”">

**The screen it ended on**

<img src="final.png" width="480" alt="the section: the final screen">
