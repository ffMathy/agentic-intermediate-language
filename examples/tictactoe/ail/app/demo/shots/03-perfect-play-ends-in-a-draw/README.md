# WatchADemo · perfect play ends in a draw

✅ **Holds.** After opening Watch, the computer played nine moves alternating X and O from an empty board (X first); the board filled (X X O / O O X / X O X) with no line, the status now says "It's a draw" and a "Watch again" button is shown.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: perfect play ends in a draw
Given the demo has just opened
When nine moves have been played
Then the status says "It's a draw"
And "Watch again" is shown
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (12)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. 👁 watched, 0.7 s after click “Watch”<br>
   <img src="step-02.png" width="512" alt="step 2: 👁 watched, 0.7 s after click “Watch”">

3. 👁 watched, 1.2 s after click “Watch”<br>
   <img src="step-03.png" width="512" alt="step 3: 👁 watched, 1.2 s after click “Watch”">

4. 👁 watched, 1.8 s after click “Watch”<br>
   <img src="step-04.png" width="512" alt="step 4: 👁 watched, 1.8 s after click “Watch”">

5. 👁 watched, 2.4 s after click “Watch”<br>
   <img src="step-05.png" width="512" alt="step 5: 👁 watched, 2.4 s after click “Watch”">

6. 👁 watched, 3 s after click “Watch”<br>
   <img src="step-06.png" width="512" alt="step 6: 👁 watched, 3 s after click “Watch”">

7. 👁 watched, 3.6 s after click “Watch”<br>
   <img src="step-07.png" width="512" alt="step 7: 👁 watched, 3.6 s after click “Watch”">

8. 👁 watched, 4.2 s after click “Watch”<br>
   <img src="step-08.png" width="512" alt="step 8: 👁 watched, 4.2 s after click “Watch”">

9. 👁 watched, 4.8 s after click “Watch”<br>
   <img src="step-09.png" width="512" alt="step 9: 👁 watched, 4.8 s after click “Watch”">

10. 👁 watched, 5.4 s after click “Watch”<br>
   <img src="step-10.png" width="512" alt="step 10: 👁 watched, 5.4 s after click “Watch”">

11. 👁 watched, 6 s after click “Watch”<br>
   <img src="step-11.png" width="512" alt="step 11: 👁 watched, 6 s after click “Watch”">

12. 👁 watched, 6.6 s after click “Watch”<br>
   <img src="step-12.png" width="512" alt="step 12: 👁 watched, 6.6 s after click “Watch”">

**The screen it ended on**, after: click “Watch”

<img src="final.png" width="512" alt="perfect play ends in a draw: the final screen">
