# WalkthroughPlayer · playing

✅ **Holds.** After pressing "Play", the watched screens showed the "Pause" button and no "Play the walkthrough (1:25)" button. The time first read "0:00 / 1:25", then "0:01 / 1:25" about 1500 ms later. After pressing "Pause", the controls show the "Play" button again (the player is paused at 0:08 / 1:25).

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

**Steps** (24)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Walkthrough player”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Walkthrough player”">

2. before: click “Play”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Play”">

3. 👁 watched, 0.5 s after click “Play”<br>
   <img src="step-03.png" width="320" alt="step 3: 👁 watched, 0.5 s after click “Play”">

4. 👁 watched, 1 s after click “Play”<br>
   <img src="step-04.png" width="320" alt="step 4: 👁 watched, 1 s after click “Play”">

5. 👁 watched, 1.6 s after click “Play”<br>
   <img src="step-05.png" width="320" alt="step 5: 👁 watched, 1.6 s after click “Play”">

6. 👁 watched, 2 s after click “Play”<br>
   <img src="step-06.png" width="320" alt="step 6: 👁 watched, 2 s after click “Play”">

7. before: go to /<br>
   <img src="step-07.png" width="320" alt="step 7: before: go to /">

8. before: scroll to “ail build”<br>
   <img src="step-08.png" width="320" alt="step 8: before: scroll to “ail build”">

9. before: click “Play”<br>
   <img src="step-09.png" width="320" alt="step 9: before: click “Play”">

10. 👁 watched, 0.5 s after click “Play”<br>
   <img src="step-10.png" width="320" alt="step 10: 👁 watched, 0.5 s after click “Play”">

11. 👁 watched, 1 s after click “Play”<br>
   <img src="step-11.png" width="320" alt="step 11: 👁 watched, 1 s after click “Play”">

12. 👁 watched, 1.5 s after click “Play”<br>
   <img src="step-12.png" width="320" alt="step 12: 👁 watched, 1.5 s after click “Play”">

13. 👁 watched, 2 s after click “Play”<br>
   <img src="step-13.png" width="320" alt="step 13: 👁 watched, 2 s after click “Play”">

14. 👁 watched, 2.5 s after click “Play”<br>
   <img src="step-14.png" width="320" alt="step 14: 👁 watched, 2.5 s after click “Play”">

15. before: go to /<br>
   <img src="step-15.png" width="320" alt="step 15: before: go to /">

16. before: make the window 1024 × 1400<br>
   <img src="step-16.png" width="320" alt="step 16: before: make the window 1024 × 1400">

17. before: scroll to “Walkthrough player”<br>
   <img src="step-17.png" width="320" alt="step 17: before: scroll to “Walkthrough player”">

18. before: click “Play”<br>
   <img src="step-18.png" width="320" alt="step 18: before: click “Play”">

19. 👁 watched, 0.6 s after click “Play”<br>
   <img src="step-19.png" width="320" alt="step 19: 👁 watched, 0.6 s after click “Play”">

20. 👁 watched, 1 s after click “Play”<br>
   <img src="step-20.png" width="320" alt="step 20: 👁 watched, 1 s after click “Play”">

21. 👁 watched, 1.6 s after click “Play”<br>
   <img src="step-21.png" width="320" alt="step 21: 👁 watched, 1.6 s after click “Play”">

22. 👁 watched, 2 s after click “Play”<br>
   <img src="step-22.png" width="320" alt="step 22: 👁 watched, 2 s after click “Play”">

23. 👁 watched, 2.6 s after click “Play”<br>
   <img src="step-23.png" width="320" alt="step 23: 👁 watched, 2.6 s after click “Play”">

24. before: click “Pause”<br>
   <img src="step-24.png" width="320" alt="step 24: before: click “Pause”">

**The screen it ended on**

<img src="final.png" width="480" alt="playing: the final screen">
