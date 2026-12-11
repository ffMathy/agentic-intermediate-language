# WatchADemo · the demo starts on its own

✅ **Holds.** Just after "Watch" was picked, the screens at 0.2 s and 0.4 s both show all nine squares empty and the status "X's turn". The demo then went on by itself: X was placed in row 1, column 1 and the status became "O's turn".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the demo starts on its own
Given the demo has just opened
Then the board is empty and the status says "X's turn"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (3)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. 👁 watched, 0.2 s after click “Watch”<br>
   <img src="step-02.png" width="512" alt="step 2: 👁 watched, 0.2 s after click “Watch”">

3. 👁 watched, 0.4 s after click “Watch”<br>
   <img src="step-03.png" width="512" alt="step 3: 👁 watched, 0.4 s after click “Watch”">

**The screen it ended on**, after: click “Watch”

<img src="final.png" width="512" alt="the demo starts on its own: the final screen">
