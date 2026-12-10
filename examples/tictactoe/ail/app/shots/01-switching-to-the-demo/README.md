# App · switching to the demo

✅ **Holds.** Right after picking "Watch" (0.5 s screen) the Mode control has "Watch" checked, the demo board is shown empty and the status says "X's turn". The demo then plays by itself (X, O, X, O, X), and every square button in the Board grid is [disabled], so nothing can be picked.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: switching to the demo
Given the play area is shown
When the viewer picks "Watch"
Then the demo is shown, nothing can be picked, and the status says "X's turn"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (7)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Watch”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Watch”">

2. 👁 watched, 0.5 s after click “Watch”<br>
   <img src="step-02.png" width="320" alt="step 2: 👁 watched, 0.5 s after click “Watch”">

3. 👁 watched, 1 s after click “Watch”<br>
   <img src="step-03.png" width="320" alt="step 3: 👁 watched, 1 s after click “Watch”">

4. 👁 watched, 1.5 s after click “Watch”<br>
   <img src="step-04.png" width="320" alt="step 4: 👁 watched, 1.5 s after click “Watch”">

5. 👁 watched, 2 s after click “Watch”<br>
   <img src="step-05.png" width="320" alt="step 5: 👁 watched, 2 s after click “Watch”">

6. 👁 watched, 2.5 s after click “Watch”<br>
   <img src="step-06.png" width="320" alt="step 6: 👁 watched, 2.5 s after click “Watch”">

7. 👁 watched, 3 s after click “Watch”<br>
   <img src="step-07.png" width="320" alt="step 7: 👁 watched, 3 s after click “Watch”">

**The screen it ended on**

<img src="final.png" width="480" alt="switching to the demo: the final screen">
