# WalkthroughPlayer · picking a chapter

✅ **Holds.** After pressing "Chapter 3: Checks written once, then pinned", the heading read "Checks written once, then pinned" and that step was the current one. The terminal showed all four of its lines, the first being "· App: deriving checks from its scenarios". After pressing "Chapter 10: Everything checks out", the player shows "Chapter 10 of 10" with the heading "Everything checks out", and the "Next" button is shown greyed out and disabled while "Previous" and "Play" stay active.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: picking a chapter
Given the page is open
When the visitor presses the button "Chapter 3: Checks written once, then pinned"
Then the chapter heading reads "Checks written once, then pinned" and that button is the current step
And the terminal shows all four of its lines, the first being "· App: deriving checks from its scenarios"
When the visitor presses the button "Chapter 10: Everything checks out"
Then the button "Next chapter" is disabled
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (7)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Chapter 3: Checks written once, then pi…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Chapter 3: Checks written once, then pi…”">

2. before: click “Chapter 3: Checks written once, then pi…”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Chapter 3: Checks written once, then pi…”">

3. before: scroll to “App: deriving checks from its scenarios”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “App: deriving checks from its scenarios”">

4. before: scroll to “Chapter 10: Everything checks out”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “Chapter 10: Everything checks out”">

5. before: scroll to “App: deriving checks from its scenarios”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “App: deriving checks from its scenarios”">

6. before: scroll to “Checks written once, then pinned”<br>
   <img src="step-06.png" width="320" alt="step 6: before: scroll to “Checks written once, then pinned”">

7. before: click “Chapter 10: Everything checks out”<br>
   <img src="step-07.png" width="320" alt="step 7: before: click “Chapter 10: Everything checks out”">

**The screen it ended on**

<img src="final.png" width="480" alt="picking a chapter: the final screen">
