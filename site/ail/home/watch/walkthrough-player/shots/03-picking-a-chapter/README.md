# WalkthroughPlayer · picking a chapter

✅ **Holds.** Pressing "Chapter 5: Rejected, then tried again" showed the heading "Rejected, then tried again" with that step marked current. The terminal showed all three lines, starting with "· WatchADemo: attempt 1 rejected". After pressing "Chapter 10: Everything checks out", the player shows "Chapter 10 of 10" and the "Next" button is greyed out as disabled.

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

**Steps** (6)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: click “Watch it work”<br>
   <img src="step-02.png" width="512" alt="step 2: after: click “Watch it work”">

3. after: click “Chapter 5: Rejected, then tried again”<br>
   <img src="step-03.png" width="512" alt="step 3: after: click “Chapter 5: Rejected, then tried again”">

4. after: scroll to “Walkthrough player”<br>
   <img src="step-04.png" width="512" alt="step 4: after: scroll to “Walkthrough player”">

5. after: scroll to “· WatchADemo: attempt 1 rejected”<br>
   <img src="step-05.png" width="512" alt="step 5: after: scroll to “· WatchADemo: attempt 1 rejected”">

6. after: scroll to “Chapter 5: Rejected, then tried again”<br>
   <img src="step-06.png" width="512" alt="step 6: after: scroll to “Chapter 5: Rejected, then tried again”">

**The screen it ended on**, after: click “Chapter 10: Everything checks out”

<img src="final.png" width="512" alt="picking a chapter: the final screen">
