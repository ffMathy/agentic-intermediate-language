# App · switching to the demo

✅ **Holds.** After picking "Watch", the Mode control shows Watch checked. The demo is shown: the board plays by itself, with X at row 1 column 1 after 1 s and O in the centre after 1.5 s. All nine board squares are disabled, so nothing can be picked. At 0.5 s the board was empty and the status said "X's turn".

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. 👁 watched, 0.5 s after click “Watch”<br>
   <img src="step-02.png" width="512" alt="step 2: 👁 watched, 0.5 s after click “Watch”">

3. 👁 watched, 1 s after click “Watch”<br>
   <img src="step-03.png" width="512" alt="step 3: 👁 watched, 1 s after click “Watch”">

4. 👁 watched, 1.5 s after click “Watch”<br>
   <img src="step-04.png" width="512" alt="step 4: 👁 watched, 1.5 s after click “Watch”">

**The screen it ended on**, after: click “Watch”

<img src="final.png" width="512" alt="switching to the demo: the final screen">
