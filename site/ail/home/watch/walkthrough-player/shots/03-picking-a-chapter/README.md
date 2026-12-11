# WalkthroughPlayer · picking a chapter

✅ **Holds.** After pressing "Chapter 5: Rejected, then tried again", the heading read "Rejected, then tried again". That step was shown as current (bold), and the terminal showed its lines starting with "· WatchADemo: attempt 1 rejected". After pressing "Chapter 10: Everything checks out", the player shows "Chapter 10 of 10" and "Everything checks out", and the Next chapter button is greyed out as disabled.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: picking a chapter
Given the page is open
When the visitor presses the button "Chapter 5: Rejected, then tried again"
Then the chapter heading reads "Rejected, then tried again" and that button is the current step
And the terminal shows all three of its lines, the first being "· WatchADemo: attempt 1 rejected"
When the visitor presses the button "Chapter 10: Everything checks out"
Then the button "Next chapter" is disabled
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (4)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Chapter 5: Rejected, then tried again”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Chapter 5: Rejected, then tried again”">

2. before: click “Chapter 5: Rejected, then tried again”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Chapter 5: Rejected, then tried again”">

3. before: scroll to “WatchADemo: attempt 1 rejected”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “WatchADemo: attempt 1 rejected”">

4. before: click “Chapter 10: Everything checks out”<br>
   <img src="step-04.png" width="320" alt="step 4: before: click “Chapter 10: Everything checks out”">

**The screen it ended on**

<img src="final.png" width="480" alt="picking a chapter: the final screen">
