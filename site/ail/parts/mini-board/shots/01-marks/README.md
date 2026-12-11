# MiniBoard · marks

✅ **Holds.** With the marks "X___O____", the board draws exactly two marks: a blue X in the top-left square (square 0) and a red O in the centre (square 4). All seven other squares, including the whole bottom row, are empty. The image's accessible name is "X O".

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: make the window 1024 × 1100

<img src="final.png" width="512" alt="marks: the final screen">
