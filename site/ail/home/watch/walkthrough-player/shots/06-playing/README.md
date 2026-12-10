# WalkthroughPlayer · playing

✅ **Holds.** Pressing Play replaced the big button with "Pause" and the title bar read "0:00 / 1:25", then "0:01 / 1:25" about 1.5 s later, in the screens watched after step 13 (my note at step 14 records this). After pressing Pause, the controls show the "Play" button again. The player has since moved on to chapter 2 ("What is out of date") and the time reads "0:06 / 1:25".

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

**Steps** (30)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Watch it work”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Watch it work”">

2. before: scroll to “Walkthrough player”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Walkthrough player”">

3. before: click “Play”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “Play”">

4. 👁 watched, 0.6 s after click “Play”<br>
   <img src="step-04.png" width="320" alt="step 4: 👁 watched, 0.6 s after click “Play”">

5. 👁 watched, 1 s after click “Play”<br>
   <img src="step-05.png" width="320" alt="step 5: 👁 watched, 1 s after click “Play”">

6. 👁 watched, 1.5 s after click “Play”<br>
   <img src="step-06.png" width="320" alt="step 6: 👁 watched, 1.5 s after click “Play”">

7. 👁 watched, 2.1 s after click “Play”<br>
   <img src="step-07.png" width="320" alt="step 7: 👁 watched, 2.1 s after click “Play”">

8. before: go to /#watch<br>
   <img src="step-08.png" width="320" alt="step 8: before: go to /#watch">

9. before: go to /<br>
   <img src="step-09.png" width="320" alt="step 9: before: go to /">

10. before: click “Watch it work”<br>
   <img src="step-10.png" width="320" alt="step 10: before: click “Watch it work”">

11. before: scroll to “Walkthrough player”<br>
   <img src="step-11.png" width="320" alt="step 11: before: scroll to “Walkthrough player”">

12. before: click “Play”<br>
   <img src="step-12.png" width="320" alt="step 12: before: click “Play”">

13. 👁 watched, 0.3 s after click “Play”<br>
   <img src="step-13.png" width="320" alt="step 13: 👁 watched, 0.3 s after click “Play”">

14. 👁 watched, 0.6 s after click “Play”<br>
   <img src="step-14.png" width="320" alt="step 14: 👁 watched, 0.6 s after click “Play”">

15. 👁 watched, 0.9 s after click “Play”<br>
   <img src="step-15.png" width="320" alt="step 15: 👁 watched, 0.9 s after click “Play”">

16. 👁 watched, 1.2 s after click “Play”<br>
   <img src="step-16.png" width="320" alt="step 16: 👁 watched, 1.2 s after click “Play”">

17. 👁 watched, 1.5 s after click “Play”<br>
   <img src="step-17.png" width="320" alt="step 17: 👁 watched, 1.5 s after click “Play”">

18. 👁 watched, 1.8 s after click “Play”<br>
   <img src="step-18.png" width="320" alt="step 18: 👁 watched, 1.8 s after click “Play”">

19. before: make the window 1024 × 1300<br>
   <img src="step-19.png" width="320" alt="step 19: before: make the window 1024 × 1300">

20. before: go to /<br>
   <img src="step-20.png" width="320" alt="step 20: before: go to /">

21. before: click “Watch it work”<br>
   <img src="step-21.png" width="320" alt="step 21: before: click “Watch it work”">

22. before: scroll to “Walkthrough player”<br>
   <img src="step-22.png" width="320" alt="step 22: before: scroll to “Walkthrough player”">

23. before: click “Play”<br>
   <img src="step-23.png" width="320" alt="step 23: before: click “Play”">

24. 👁 watched, 0.4 s after click “Play”<br>
   <img src="step-24.png" width="320" alt="step 24: 👁 watched, 0.4 s after click “Play”">

25. 👁 watched, 0.7 s after click “Play”<br>
   <img src="step-25.png" width="320" alt="step 25: 👁 watched, 0.7 s after click “Play”">

26. 👁 watched, 1 s after click “Play”<br>
   <img src="step-26.png" width="320" alt="step 26: 👁 watched, 1 s after click “Play”">

27. 👁 watched, 1.3 s after click “Play”<br>
   <img src="step-27.png" width="320" alt="step 27: 👁 watched, 1.3 s after click “Play”">

28. 👁 watched, 1.6 s after click “Play”<br>
   <img src="step-28.png" width="320" alt="step 28: 👁 watched, 1.6 s after click “Play”">

29. 👁 watched, 1.9 s after click “Play”<br>
   <img src="step-29.png" width="320" alt="step 29: 👁 watched, 1.9 s after click “Play”">

30. before: click “Pause”<br>
   <img src="step-30.png" width="320" alt="step 30: before: click “Pause”">

**The screen it ended on**

<img src="final.png" width="480" alt="playing: the final screen">
