# ProofScreens · the screens

✅ **Holds.** Stop 7 shows two screenshots side by side. The first is the image named "Screenshot at the end of the check “winning”" with the caption ✓ “winning”. The second is the image named "Screenshot at the end of the check “the computer answers”" with the caption ✓ “the computer answers”. Under them the line reads "Committed beside the spec, in examples/tictactoe/ail/app/play/shots/".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the screens
Given the stop is shown
Then it shows the images named "Screenshot at the end of the check “winning”" and "Screenshot at the end of the check “the computer answers”", in that order
And it shows a line containing "examples/tictactoe/ail/app/play/shots/"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (3)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “7 Proof”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “7 Proof”">

2. before: scroll to “Committed beside the spec, in”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Committed beside the spec, in”">

3. before: hover over “Screenshot at the end of the check “the…”<br>
   <img src="step-03.png" width="320" alt="step 3: before: hover over “Screenshot at the end of the check “the…”">

**The screen it ended on**

<img src="final.png" width="480" alt="the screens: the final screen">
