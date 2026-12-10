# WalkthroughPlayer · next and previous

✅ **Holds.** On opening, "Previous chapter" was disabled on chapter 1. Pressing "Next chapter" changed the heading to "What is out of date". Pressing "Previous chapter" changed it back to "The spec changes, not code", and the screen now shows "Chapter 1 of 10" with Previous greyed out again.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: next and previous
Given the page is open
Then the button "Previous chapter" is disabled
When the visitor presses "Next chapter"
Then the chapter heading reads "What is out of date"
When the visitor presses "Previous chapter"
Then the chapter heading reads "The spec changes, not code"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (3)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Previous chapter”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Previous chapter”">

2. before: click “Next chapter”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Next chapter”">

3. before: click “Previous chapter”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “Previous chapter”">

**The screen it ended on**

<img src="final.png" width="480" alt="next and previous: the final screen">
