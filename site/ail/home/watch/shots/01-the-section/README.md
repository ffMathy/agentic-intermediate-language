# WatchSection · the section

✅ **Holds.** Following the "Watch it work" link (#watch) brought this section to the top of the screen, so it has the id "watch". Its heading reads "Watch AIL build, and adopt", styled like the page's other level 2 headings; the tree was cut short before it, so the level comes from the styling. The eyebrow "SEE IT RUN" is shown directly above the heading.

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: click “Watch it work”<br>
   <img src="step-02.png" width="512" alt="step 2: after: click “Watch it work”">

**The screen it ended on**, after: scroll to “Watch AIL build, and adopt”

<img src="final.png" width="512" alt="the section: the final screen">
