# ExperienceFigure · the picture

✅ **Holds.** At stop 3 (Experience) the accessibility tree shows img "Three frames: an empty board, X in the center, then O answers after 300 ms". Its text is "X O X 300 ms Given: vs computer When: X picks Then: O answers X's turn", so it contains "Given:", "vs computer", "When:", "X picks", "Then:", "O answers" and "300 ms". The screenshot shows the three boards with those captions and "300 ms" between the last two.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the picture
Given the stop is shown
Then an image named "Three frames: an empty board, X in the center, then O answers after 300 ms" is shown
And it contains the texts "Given:", "vs computer", "When:", "X picks", "Then:", "O answers" and "300 ms"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Three frames: an empty board, X in the …”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Three frames: an empty board, X in the …”">

**The screen it ended on**

<img src="final.png" width="480" alt="the picture: the final screen">
