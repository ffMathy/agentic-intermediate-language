# WalkthroughPlayer · picking a chapter

✅ **Holds.** After pressing "Chapter 3: Checks written once, then pinned", the heading read "Checks written once, then pinned" ("Chapter 3 of 10"). Its label was the bold current step in the chapter row. The terminal showed all four lines, the first being "· App: deriving checks from its scenarios". After pressing "Chapter 10: Everything checks out", the player shows "Chapter 10 of 10", "Everything checks out", and the Next button is greyed out and disabled.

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

**Steps** (6)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Chapter 3: Checks written once, then pi…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Chapter 3: Checks written once, then pi…”">

2. before: click “Chapter 3: Checks written once, then pi…”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Chapter 3: Checks written once, then pi…”">

3. before: scroll to “· App: deriving checks from its scenari…”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “· App: deriving checks from its scenari…”">

4. before: scroll to “Chapter 10: Everything checks out”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “Chapter 10: Everything checks out”">

5. before: click “Chapter 10: Everything checks out”<br>
   <img src="step-05.png" width="320" alt="step 5: before: click “Chapter 10: Everything checks out”">

6. before: scroll to “Next chapter”<br>
   <img src="step-06.png" width="320" alt="step 6: before: scroll to “Next chapter”">

**The screen it ended on**

<img src="final.png" width="480" alt="picking a chapter: the final screen">
