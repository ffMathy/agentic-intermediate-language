# WatchADemo · watch again

✅ **Holds.** The screens 0.2 s and 0.4 s after pressing "Watch again" show an empty board, the status "X's turn", and no "Watch again" button. The demo then went on by itself: the screen now shows X in row 1, column 1 and "O's turn", with the board still disabled.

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

**Steps** (5)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Watch”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Watch”">

2. before: wait 6 s<br>
   <img src="step-02.png" width="320" alt="step 2: before: wait 6 s">

3. before: click “Watch again”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “Watch again”">

4. 👁 watched, 0.2 s after click “Watch again”<br>
   <img src="step-04.png" width="320" alt="step 4: 👁 watched, 0.2 s after click “Watch again”">

5. 👁 watched, 0.4 s after click “Watch again”<br>
   <img src="step-05.png" width="320" alt="step 5: 👁 watched, 0.4 s after click “Watch again”">

**The screen it ended on**

<img src="final.png" width="480" alt="watch again: the final screen">
