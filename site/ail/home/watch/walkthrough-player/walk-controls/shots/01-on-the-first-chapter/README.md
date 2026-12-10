# WalkControls · on the first chapter

✅ **Holds.** On chapter 1 of 10 ("The spec changes, not code"), the play button reads "Play". The controls row shows three buttons in order: Previous (accessible name "Previous chapter", found by that name earlier), Play, then Next. Previous is greyed out at reduced opacity, which is how a disabled button looks. Next is shown at full strength, so it is enabled.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: on the first chapter
Given the play button reads "Play" on the first of several chapters
Then the buttons "Previous chapter", "Play" and "Next chapter" are shown, in that order
And "Previous chapter" is disabled and "Next chapter" is not
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Watch it work”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Watch it work”">

2. before: scroll to “Previous chapter”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Previous chapter”">

**The screen it ended on**

<img src="final.png" width="480" alt="on the first chapter: the final screen">
