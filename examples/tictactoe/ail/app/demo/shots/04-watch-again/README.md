# WatchADemo · watch again

✅ **Holds.** 0.2 s and 0.4 s after pressing "Watch again", all nine squares are empty, the status says "X's turn", and there is no "Watch again" button. The demo then plays again by itself: X in the top-left at 0.6 s, then O in the centre.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: watch again
Given the demo has ended
When the viewer presses "Watch again"
Then the board is empty, the status says "X's turn", and "Watch again" is gone
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (8)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: click “Watch”<br>
   <img src="step-02.png" width="512" alt="step 2: after: click “Watch”">

3. after: wait 6.5 s<br>
   <img src="step-03.png" width="512" alt="step 3: after: wait 6.5 s">

4. 👁 watched, 0.2 s after click “Watch again”<br>
   <img src="step-04.png" width="512" alt="step 4: 👁 watched, 0.2 s after click “Watch again”">

5. 👁 watched, 0.4 s after click “Watch again”<br>
   <img src="step-05.png" width="512" alt="step 5: 👁 watched, 0.4 s after click “Watch again”">

6. 👁 watched, 0.6 s after click “Watch again”<br>
   <img src="step-06.png" width="512" alt="step 6: 👁 watched, 0.6 s after click “Watch again”">

7. 👁 watched, 0.8 s after click “Watch again”<br>
   <img src="step-07.png" width="512" alt="step 7: 👁 watched, 0.8 s after click “Watch again”">

8. 👁 watched, 1 s after click “Watch again”<br>
   <img src="step-08.png" width="512" alt="step 8: 👁 watched, 1 s after click “Watch again”">

**The screen it ended on**, after: click “Watch again”

<img src="final.png" width="512" alt="watch again: the final screen">
