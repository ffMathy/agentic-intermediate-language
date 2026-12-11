# WalkthroughPlayer · next and previous

✅ **Holds.** When the page opened on chapter 1, "Previous chapter" was disabled (greyed out). After pressing "Next chapter" the heading read "What is out of date". After pressing "Previous chapter" the screen shows "Chapter 1 of 10" with the heading "The spec changes, not code", and Previous is greyed out again.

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

**Steps** (4)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “Walkthrough player”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “Walkthrough player”">

3. after: scroll to “Previous chapter”<br>
   <img src="step-03.png" width="512" alt="step 3: after: scroll to “Previous chapter”">

4. after: click “Next chapter”<br>
   <img src="step-04.png" width="512" alt="step 4: after: click “Next chapter”">

**The screen it ended on**, after: click “Previous chapter”

<img src="final.png" width="512" alt="next and previous: the final screen">
