# WalkthroughPlayer · playing

✅ **Holds.** After pressing "Play":
- The "Pause" button was shown.
- The large "Play the walkthrough (1:25)" button was gone.
- The time read "0:00 / 1:25".
- About 1.5 s later the watched screens showed "0:01 / 1:25".

After pressing "Pause" the control button reads "Play" again. The screen now shows "0:08 / 1:25" on chapter 2 because the walkthrough kept playing until Pause was pressed.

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

**Steps** (28)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Walkthrough player”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Walkthrough player”">

2. before: click “Play”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Play”">

3. 👁 watched, 0.5 s after click “Play”<br>
   <img src="step-03.png" width="320" alt="step 3: 👁 watched, 0.5 s after click “Play”">

4. 👁 watched, 1.1 s after click “Play”<br>
   <img src="step-04.png" width="320" alt="step 4: 👁 watched, 1.1 s after click “Play”">

5. 👁 watched, 1.6 s after click “Play”<br>
   <img src="step-05.png" width="320" alt="step 5: 👁 watched, 1.6 s after click “Play”">

6. 👁 watched, 2 s after click “Play”<br>
   <img src="step-06.png" width="320" alt="step 6: 👁 watched, 2 s after click “Play”">

7. before: go to /<br>
   <img src="step-07.png" width="320" alt="step 7: before: go to /">

8. before: scroll to “Walkthrough player”<br>
   <img src="step-08.png" width="320" alt="step 8: before: scroll to “Walkthrough player”">

9. before: make the window 1024 × 1300<br>
   <img src="step-09.png" width="320" alt="step 9: before: make the window 1024 × 1300">

10. before: scroll to “ail build”<br>
   <img src="step-10.png" width="320" alt="step 10: before: scroll to “ail build”">

11. before: click “Play”<br>
   <img src="step-11.png" width="320" alt="step 11: before: click “Play”">

12. 👁 watched, 0.6 s after click “Play”<br>
   <img src="step-12.png" width="320" alt="step 12: 👁 watched, 0.6 s after click “Play”">

13. 👁 watched, 1.1 s after click “Play”<br>
   <img src="step-13.png" width="320" alt="step 13: 👁 watched, 1.1 s after click “Play”">

14. 👁 watched, 1.6 s after click “Play”<br>
   <img src="step-14.png" width="320" alt="step 14: 👁 watched, 1.6 s after click “Play”">

15. 👁 watched, 2.1 s after click “Play”<br>
   <img src="step-15.png" width="320" alt="step 15: 👁 watched, 2.1 s after click “Play”">

16. 👁 watched, 2.6 s after click “Play”<br>
   <img src="step-16.png" width="320" alt="step 16: 👁 watched, 2.6 s after click “Play”">

17. 👁 watched, 3.1 s after click “Play”<br>
   <img src="step-17.png" width="320" alt="step 17: 👁 watched, 3.1 s after click “Play”">

18. before: make the window 1024 × 2000<br>
   <img src="step-18.png" width="320" alt="step 18: before: make the window 1024 × 2000">

19. before: go to /<br>
   <img src="step-19.png" width="320" alt="step 19: before: go to /">

20. before: scroll to “ail build”<br>
   <img src="step-20.png" width="320" alt="step 20: before: scroll to “ail build”">

21. before: click “Play”<br>
   <img src="step-21.png" width="320" alt="step 21: before: click “Play”">

22. 👁 watched, 0.6 s after click “Play”<br>
   <img src="step-22.png" width="320" alt="step 22: 👁 watched, 0.6 s after click “Play”">

23. 👁 watched, 1.1 s after click “Play”<br>
   <img src="step-23.png" width="320" alt="step 23: 👁 watched, 1.1 s after click “Play”">

24. 👁 watched, 1.6 s after click “Play”<br>
   <img src="step-24.png" width="320" alt="step 24: 👁 watched, 1.6 s after click “Play”">

25. 👁 watched, 2.1 s after click “Play”<br>
   <img src="step-25.png" width="320" alt="step 25: 👁 watched, 2.1 s after click “Play”">

26. 👁 watched, 2.6 s after click “Play”<br>
   <img src="step-26.png" width="320" alt="step 26: 👁 watched, 2.6 s after click “Play”">

27. 👁 watched, 3.1 s after click “Play”<br>
   <img src="step-27.png" width="320" alt="step 27: 👁 watched, 3.1 s after click “Play”">

28. before: click “Pause”<br>
   <img src="step-28.png" width="320" alt="step 28: before: click “Pause”">

**The screen it ended on**

<img src="final.png" width="480" alt="playing: the final screen">
