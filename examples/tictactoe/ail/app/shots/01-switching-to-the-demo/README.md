# App · switching to the demo

✅ **Holds.** After picking "Watch" from the play area, the Watch radio is checked and the demo plays moves by itself: X top-left, then O in the centre. Half a second after the pick the board was empty and the status said "X's turn". Every square button is disabled, so nothing can be picked.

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

**Steps** (4)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Watch”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Watch”">

2. 👁 watched, 0.5 s after click “Watch”<br>
   <img src="step-02.png" width="320" alt="step 2: 👁 watched, 0.5 s after click “Watch”">

3. 👁 watched, 1 s after click “Watch”<br>
   <img src="step-03.png" width="320" alt="step 3: 👁 watched, 1 s after click “Watch”">

4. 👁 watched, 1.5 s after click “Watch”<br>
   <img src="step-04.png" width="320" alt="step 4: 👁 watched, 1.5 s after click “Watch”">

**The screen it ended on**

<img src="final.png" width="480" alt="switching to the demo: the final screen">
