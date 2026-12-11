# PlayAGame · draw

✅ **Holds.** After X picked the last square (row 3, column 3), the board is full with no line of three, and the status says "It's a draw".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: draw
Given a game where the board fills up without a line
When the last square is picked
Then the status says "It's a draw"
```

**Test data**

- a Friend game: X r1c1, O r1c2, X r1c3, O r2c2, X r2c1, O r2c3, X r3c2, O r3c1, then X r3c3 as the last square

**Steps** (9)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: click “Row 1, column 1, empty”<br>
   <img src="step-02.png" width="512" alt="step 2: after: click “Row 1, column 1, empty”">

3. after: click “Row 1, column 2, empty”<br>
   <img src="step-03.png" width="512" alt="step 3: after: click “Row 1, column 2, empty”">

4. after: click “Row 1, column 3, empty”<br>
   <img src="step-04.png" width="512" alt="step 4: after: click “Row 1, column 3, empty”">

5. after: click “Row 2, column 2, empty”<br>
   <img src="step-05.png" width="512" alt="step 5: after: click “Row 2, column 2, empty”">

6. after: click “Row 2, column 1, empty”<br>
   <img src="step-06.png" width="512" alt="step 6: after: click “Row 2, column 1, empty”">

7. after: click “Row 2, column 3, empty”<br>
   <img src="step-07.png" width="512" alt="step 7: after: click “Row 2, column 3, empty”">

8. after: click “Row 3, column 2, empty”<br>
   <img src="step-08.png" width="512" alt="step 8: after: click “Row 3, column 2, empty”">

9. after: click “Row 3, column 1, empty”<br>
   <img src="step-09.png" width="512" alt="step 9: after: click “Row 3, column 1, empty”">

**The screen it ended on**, after: click “Row 3, column 3, empty”

<img src="final.png" width="512" alt="draw: the final screen">
