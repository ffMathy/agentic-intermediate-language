# WalkthroughPlayer · picking a chapter

✅ **Holds.** Pressing "Chapter 5: Rejected, then tried again" showed the heading "Rejected, then tried again", with that chapter bold as the current step in the row. The terminal showed all three of its lines, starting with "· WatchADemo: attempt 1 rejected". Pressing "Chapter 10: Everything checks out" then showed "Chapter 10 of 10" and "Everything checks out", with the Next button greyed out (disabled), while Previous and Play stay active.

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

**Steps** (7)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Watch it work”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Watch it work”">

2. before: scroll to “Chapter 5: Rejected, then tried again”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Chapter 5: Rejected, then tried again”">

3. before: click “Chapter 5: Rejected, then tried again”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “Chapter 5: Rejected, then tried again”">

4. before: scroll to “Walkthrough player”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “Walkthrough player”">

5. before: scroll to “· WatchADemo: attempt 1 rejected”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “· WatchADemo: attempt 1 rejected”">

6. before: scroll to “Chapter 5: Rejected, then tried again”<br>
   <img src="step-06.png" width="320" alt="step 6: before: scroll to “Chapter 5: Rejected, then tried again”">

7. before: click “Chapter 10: Everything checks out”<br>
   <img src="step-07.png" width="320" alt="step 7: before: click “Chapter 10: Everything checks out”">

**The screen it ended on**

<img src="final.png" width="480" alt="picking a chapter: the final screen">
