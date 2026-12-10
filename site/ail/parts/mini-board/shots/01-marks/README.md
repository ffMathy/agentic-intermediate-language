# MiniBoard · marks

✅ **Holds.** The MiniBoard for marks "X___O____" draws exactly two marks: an X in the top-left square (index 0) and an O in the centre (index 4). The other seven squares are empty, and the image's accessible name is "X O".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: marks
Given the marks "X___O____"
Then exactly two marks are drawn: an X and an O
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: make the window 1024 × 1100<br>
   <img src="step-01.png" width="320" alt="step 1: before: make the window 1024 × 1100">

**The screen it ended on**

<img src="final.png" width="480" alt="marks: the final screen">
