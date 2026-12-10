# WatchADemo · the computer plays both sides

✅ **Holds.** After pressing "Watch" the board was empty with "X's turn" (0.2–0.4 s). At 0.6 s one square (row 1, column 1) showed X and the status said "O's turn". About 600 ms later (1.4 s) one square (row 2, column 2) showed O and the status said "X's turn". The board stays locked (all cells disabled) throughout.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the computer plays both sides
Given the demo has just opened
When 600 ms pass
Then one square shows X and the status says "O's turn"
When another 600 ms pass
Then one square shows O and the status says "X's turn"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (8)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Watch”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Watch”">

2. 👁 watched, 0.2 s after click “Watch”<br>
   <img src="step-02.png" width="320" alt="step 2: 👁 watched, 0.2 s after click “Watch”">

3. 👁 watched, 0.4 s after click “Watch”<br>
   <img src="step-03.png" width="320" alt="step 3: 👁 watched, 0.4 s after click “Watch”">

4. 👁 watched, 0.6 s after click “Watch”<br>
   <img src="step-04.png" width="320" alt="step 4: 👁 watched, 0.6 s after click “Watch”">

5. 👁 watched, 0.8 s after click “Watch”<br>
   <img src="step-05.png" width="320" alt="step 5: 👁 watched, 0.8 s after click “Watch”">

6. 👁 watched, 1 s after click “Watch”<br>
   <img src="step-06.png" width="320" alt="step 6: 👁 watched, 1 s after click “Watch”">

7. 👁 watched, 1.2 s after click “Watch”<br>
   <img src="step-07.png" width="320" alt="step 7: 👁 watched, 1.2 s after click “Watch”">

8. 👁 watched, 1.4 s after click “Watch”<br>
   <img src="step-08.png" width="320" alt="step 8: 👁 watched, 1.4 s after click “Watch”">

**The screen it ended on**

<img src="final.png" width="480" alt="the computer plays both sides: the final screen">
