# WalkthroughPlayer · playing

✅ **Holds.** After pressing "Play", the watched screens showed the "Pause" button and no "Play the walkthrough (1:25)" button, with the time at "0:00 / 1:25". About 1.5 s later the time read "0:01 / 1:25". After pressing "Pause", the controls show the "Play" button again, and the player is paused (time now 0:09 / 1:25, chapter 2).

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: playing
Given the page is open
When the visitor presses "Play"
Then the button "Pause" is shown, "Play the walkthrough (1:25)" is gone, and the time reads "0:00 / 1:25"
When 1500 ms pass
Then the time reads "0:01 / 1:25"
When the visitor presses "Pause"
Then the button "Play" is shown
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (19)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “Walkthrough player”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “Walkthrough player”">

3. 👁 watched, 0.4 s after click “Play”<br>
   <img src="step-03.png" width="512" alt="step 3: 👁 watched, 0.4 s after click “Play”">

4. 👁 watched, 0.7 s after click “Play”<br>
   <img src="step-04.png" width="512" alt="step 4: 👁 watched, 0.7 s after click “Play”">

5. 👁 watched, 1 s after click “Play”<br>
   <img src="step-05.png" width="512" alt="step 5: 👁 watched, 1 s after click “Play”">

6. 👁 watched, 1.3 s after click “Play”<br>
   <img src="step-06.png" width="512" alt="step 6: 👁 watched, 1.3 s after click “Play”">

7. 👁 watched, 1.6 s after click “Play”<br>
   <img src="step-07.png" width="512" alt="step 7: 👁 watched, 1.6 s after click “Play”">

8. after: click “Play”<br>
   <img src="step-08.png" width="512" alt="step 8: after: click “Play”">

9. after: go to /#watch<br>
   <img src="step-09.png" width="512" alt="step 9: after: go to /#watch">

10. after: make the window 1024 × 1400<br>
   <img src="step-10.png" width="512" alt="step 10: after: make the window 1024 × 1400">

11. after: go to /<br>
   <img src="step-11.png" width="512" alt="step 11: after: go to /">

12. after: scroll to “Walkthrough player”<br>
   <img src="step-12.png" width="512" alt="step 12: after: scroll to “Walkthrough player”">

13. 👁 watched, 0.4 s after click “Play”<br>
   <img src="step-13.png" width="512" alt="step 13: 👁 watched, 0.4 s after click “Play”">

14. 👁 watched, 0.7 s after click “Play”<br>
   <img src="step-14.png" width="512" alt="step 14: 👁 watched, 0.7 s after click “Play”">

15. 👁 watched, 1 s after click “Play”<br>
   <img src="step-15.png" width="512" alt="step 15: 👁 watched, 1 s after click “Play”">

16. 👁 watched, 1.3 s after click “Play”<br>
   <img src="step-16.png" width="512" alt="step 16: 👁 watched, 1.3 s after click “Play”">

17. 👁 watched, 1.6 s after click “Play”<br>
   <img src="step-17.png" width="512" alt="step 17: 👁 watched, 1.6 s after click “Play”">

18. 👁 watched, 1.9 s after click “Play”<br>
   <img src="step-18.png" width="512" alt="step 18: 👁 watched, 1.9 s after click “Play”">

19. after: click “Play”<br>
   <img src="step-19.png" width="512" alt="step 19: after: click “Play”">

**The screen it ended on**, after: click “Pause”

<img src="final.png" width="512" alt="playing: the final screen">
