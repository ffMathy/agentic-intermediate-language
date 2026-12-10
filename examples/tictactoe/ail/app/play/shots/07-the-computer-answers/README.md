# PlayAGame · the computer answers

✅ **Holds.** With the opponent set to Computer, X took the centre. 0.3 s later the status said "O's turn". By 0.5 s the computer had placed an O in row 1, column 1, and the status read "X's turn" again. It still does on the screen now.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the computer answers
Given the opponent is the computer
When X picks a square
Then shortly after, the computer places an O
And the status says "X's turn" again
```

**Test data**

- a game against the computer where X took the centre and the computer answered with the top-left square

**Steps** (8)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Computer”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Computer”">

2. before: click “Row 2, column 2, empty”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Row 2, column 2, empty”">

3. 👁 watched, 0.3 s after click “Row 2, column 2, empty”<br>
   <img src="step-03.png" width="320" alt="step 3: 👁 watched, 0.3 s after click “Row 2, column 2, empty”">

4. 👁 watched, 0.5 s after click “Row 2, column 2, empty”<br>
   <img src="step-04.png" width="320" alt="step 4: 👁 watched, 0.5 s after click “Row 2, column 2, empty”">

5. 👁 watched, 0.8 s after click “Row 2, column 2, empty”<br>
   <img src="step-05.png" width="320" alt="step 5: 👁 watched, 0.8 s after click “Row 2, column 2, empty”">

6. 👁 watched, 1 s after click “Row 2, column 2, empty”<br>
   <img src="step-06.png" width="320" alt="step 6: 👁 watched, 1 s after click “Row 2, column 2, empty”">

7. 👁 watched, 1.3 s after click “Row 2, column 2, empty”<br>
   <img src="step-07.png" width="320" alt="step 7: 👁 watched, 1.3 s after click “Row 2, column 2, empty”">

8. 👁 watched, 1.5 s after click “Row 2, column 2, empty”<br>
   <img src="step-08.png" width="320" alt="step 8: 👁 watched, 1.5 s after click “Row 2, column 2, empty”">

**The screen it ended on**

<img src="final.png" width="480" alt="the computer answers: the final screen">
