# WatchADemo · watch again

✅ **Holds.** The demo had ended and showed a "Watch again" button, which I pressed. 0.2 s later all nine squares were empty, the status read "X's turn", and the "Watch again" button was gone. It stayed that way at 0.4 s, and the demo then played its first X at 0.6 s.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: watch again
Given the demo has ended
When the viewer presses "Watch again"
Then the board is empty, the status says "X's turn", and "Watch again" is gone
```

**Test data**

- a full demo game played by the computer to its end, so that "Watch again" was shown

**Steps** (11)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Watch”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Watch”">

2. 👁 watched, 1 s after click “Watch”<br>
   <img src="step-02.png" width="320" alt="step 2: 👁 watched, 1 s after click “Watch”">

3. 👁 watched, 2 s after click “Watch”<br>
   <img src="step-03.png" width="320" alt="step 3: 👁 watched, 2 s after click “Watch”">

4. 👁 watched, 3 s after click “Watch”<br>
   <img src="step-04.png" width="320" alt="step 4: 👁 watched, 3 s after click “Watch”">

5. 👁 watched, 4 s after click “Watch”<br>
   <img src="step-05.png" width="320" alt="step 5: 👁 watched, 4 s after click “Watch”">

6. 👁 watched, 5 s after click “Watch”<br>
   <img src="step-06.png" width="320" alt="step 6: 👁 watched, 5 s after click “Watch”">

7. 👁 watched, click “Watch again”<br>
   <img src="step-07.png" width="320" alt="step 7: 👁 watched, click “Watch again”">

8. 👁 watched, 0.2 s after click “Watch again”<br>
   <img src="step-08.png" width="320" alt="step 8: 👁 watched, 0.2 s after click “Watch again”">

9. 👁 watched, 0.4 s after click “Watch again”<br>
   <img src="step-09.png" width="320" alt="step 9: 👁 watched, 0.4 s after click “Watch again”">

10. 👁 watched, 0.6 s after click “Watch again”<br>
   <img src="step-10.png" width="320" alt="step 10: 👁 watched, 0.6 s after click “Watch again”">

11. 👁 watched, 0.8 s after click “Watch again”<br>
   <img src="step-11.png" width="320" alt="step 11: 👁 watched, 0.8 s after click “Watch again”">

**The screen it ended on**

<img src="final.png" width="480" alt="watch again: the final screen">
