# WatchADemo · the computer plays both sides

✅ **Holds.** After pressing Watch the board was empty with "X's turn". By 0.8 s one square (row 1, column 1) showed X and the status said "O's turn". By 1.3 s one square (row 2, column 2) showed O and the status said "X's turn". The computer played both sides about 600 ms apart.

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

**Steps** (7)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. 👁 watched, 0.3 s after click “Watch”<br>
   <img src="step-02.png" width="512" alt="step 2: 👁 watched, 0.3 s after click “Watch”">

3. 👁 watched, 0.5 s after click “Watch”<br>
   <img src="step-03.png" width="512" alt="step 3: 👁 watched, 0.5 s after click “Watch”">

4. 👁 watched, 0.8 s after click “Watch”<br>
   <img src="step-04.png" width="512" alt="step 4: 👁 watched, 0.8 s after click “Watch”">

5. 👁 watched, 1 s after click “Watch”<br>
   <img src="step-05.png" width="512" alt="step 5: 👁 watched, 1 s after click “Watch”">

6. 👁 watched, 1.3 s after click “Watch”<br>
   <img src="step-06.png" width="512" alt="step 6: 👁 watched, 1.3 s after click “Watch”">

7. 👁 watched, 1.5 s after click “Watch”<br>
   <img src="step-07.png" width="512" alt="step 7: 👁 watched, 1.5 s after click “Watch”">

**The screen it ended on**, after: click “Watch”

<img src="final.png" width="512" alt="the computer plays both sides: the final screen">
