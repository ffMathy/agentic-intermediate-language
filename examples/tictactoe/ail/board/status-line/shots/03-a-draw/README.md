# StatusLine · a draw

✅ **Holds.** After filling all nine cells with no line of three for either player, the status line reads "It's a draw" and every cell button is disabled.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a draw
Given the game is a draw
Then the status reads "It's a draw"
```

**Test data**

- a Friend game played to a draw: X r1c1, O r1c2, X r1c3, O r2c2, X r2c1, O r2c3, X r3c2, O r3c1, X r3c3

**Steps** (9)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Row 1, column 1, empty”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Row 1, column 1, empty”">

2. before: click “Row 1, column 2, empty”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Row 1, column 2, empty”">

3. before: click “Row 1, column 3, empty”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “Row 1, column 3, empty”">

4. before: click “Row 2, column 2, empty”<br>
   <img src="step-04.png" width="320" alt="step 4: before: click “Row 2, column 2, empty”">

5. before: click “Row 2, column 1, empty”<br>
   <img src="step-05.png" width="320" alt="step 5: before: click “Row 2, column 1, empty”">

6. before: click “Row 2, column 3, empty”<br>
   <img src="step-06.png" width="320" alt="step 6: before: click “Row 2, column 3, empty”">

7. before: click “Row 3, column 2, empty”<br>
   <img src="step-07.png" width="320" alt="step 7: before: click “Row 3, column 2, empty”">

8. before: click “Row 3, column 1, empty”<br>
   <img src="step-08.png" width="320" alt="step 8: before: click “Row 3, column 1, empty”">

9. before: click “Row 3, column 3, empty”<br>
   <img src="step-09.png" width="320" alt="step 9: before: click “Row 3, column 3, empty”">

**The screen it ended on**

<img src="final.png" width="480" alt="a draw: the final screen">
