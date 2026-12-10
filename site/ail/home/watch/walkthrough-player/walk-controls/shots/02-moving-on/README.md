# WalkControls · moving on

✅ **Holds.** I opened chapter 2 with "Next chapter" and pressed Play, so the play button read "Pause" on a middle chapter. One press of "Next chapter" moved it to "Chapter 3 of 10", titled "Checks written once, then pinned", which is highlighted in the chapter row with its progress bar just starting. It stayed on chapter 3 for 0.5 s, 1 s and 1.5 s after the press, so it advanced exactly one chapter. The play button still reads "Pause".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: moving on
Given the play button reads "Pause" on a middle chapter
When the visitor presses "Next chapter"
Then the controls ask for the next chapter, once
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (7)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Next chapter”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Next chapter”">

2. before: click “Next chapter”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Next chapter”">

3. before: click “Play”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “Play”">

4. before: click “Next chapter”<br>
   <img src="step-04.png" width="320" alt="step 4: before: click “Next chapter”">

5. 👁 watched, 0.5 s after click “Next chapter”<br>
   <img src="step-05.png" width="320" alt="step 5: 👁 watched, 0.5 s after click “Next chapter”">

6. 👁 watched, 1 s after click “Next chapter”<br>
   <img src="step-06.png" width="320" alt="step 6: 👁 watched, 1 s after click “Next chapter”">

7. 👁 watched, 1.5 s after click “Next chapter”<br>
   <img src="step-07.png" width="320" alt="step 7: 👁 watched, 1.5 s after click “Next chapter”">

**The screen it ended on**

<img src="final.png" width="480" alt="moving on: the final screen">
