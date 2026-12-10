# WatchADemo · the demo starts on its own

✅ **Holds.** In the screens watched 0.2 s and 0.4 s after opening Watch, all nine squares were empty and the status said "X's turn". The demo had started without any input (X was later placed by the computer).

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

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Watch”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Watch”">

2. 👁 watched, 0.2 s after click “Watch”<br>
   <img src="step-02.png" width="320" alt="step 2: 👁 watched, 0.2 s after click “Watch”">

3. 👁 watched, 0.4 s after click “Watch”<br>
   <img src="step-03.png" width="320" alt="step 3: 👁 watched, 0.4 s after click “Watch”">

**The screen it ended on**

<img src="final.png" width="480" alt="the demo starts on its own: the final screen">
