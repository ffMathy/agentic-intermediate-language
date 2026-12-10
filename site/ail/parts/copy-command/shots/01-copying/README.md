# CopyCommand · copying

✅ **Holds.** After pressing "Copy ail build" the page shows "Clipboard holds: ail build" and the button reads "Copied" (screens at 0.3–1.3 s). From the 1.5 s screen on, the button reads "Copy" again.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: copying
Given the command "ail build" and a working clipboard
When the visitor presses the button named "Copy ail build"
Then the clipboard holds "ail build"
And the button reads "Copied"
When 1500 ms pass
Then the button reads "Copy" again
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (11)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Copy ail build”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Copy ail build”">

2. 👁 watched, 0.3 s after click “Copy ail build”<br>
   <img src="step-02.png" width="320" alt="step 2: 👁 watched, 0.3 s after click “Copy ail build”">

3. 👁 watched, 0.5 s after click “Copy ail build”<br>
   <img src="step-03.png" width="320" alt="step 3: 👁 watched, 0.5 s after click “Copy ail build”">

4. 👁 watched, 0.8 s after click “Copy ail build”<br>
   <img src="step-04.png" width="320" alt="step 4: 👁 watched, 0.8 s after click “Copy ail build”">

5. 👁 watched, 1 s after click “Copy ail build”<br>
   <img src="step-05.png" width="320" alt="step 5: 👁 watched, 1 s after click “Copy ail build”">

6. 👁 watched, 1.3 s after click “Copy ail build”<br>
   <img src="step-06.png" width="320" alt="step 6: 👁 watched, 1.3 s after click “Copy ail build”">

7. 👁 watched, 1.5 s after click “Copy ail build”<br>
   <img src="step-07.png" width="320" alt="step 7: 👁 watched, 1.5 s after click “Copy ail build”">

8. 👁 watched, 1.8 s after click “Copy ail build”<br>
   <img src="step-08.png" width="320" alt="step 8: 👁 watched, 1.8 s after click “Copy ail build”">

9. 👁 watched, 2 s after click “Copy ail build”<br>
   <img src="step-09.png" width="320" alt="step 9: 👁 watched, 2 s after click “Copy ail build”">

10. 👁 watched, 2.3 s after click “Copy ail build”<br>
   <img src="step-10.png" width="320" alt="step 10: 👁 watched, 2.3 s after click “Copy ail build”">

11. 👁 watched, 2.5 s after click “Copy ail build”<br>
   <img src="step-11.png" width="320" alt="step 11: 👁 watched, 2.5 s after click “Copy ail build”">

**The screen it ended on**

<img src="final.png" width="480" alt="copying: the final screen">
