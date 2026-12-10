# ProofScreens · the screens

✅ **Holds.** In the Proof stop (stop 6), the accessibility tree shows two images in order: "Screenshot at the end of the check “winning”", then "Screenshot at the end of the check “the computer answers”". The screen shows them side by side with ✓ “winning” and ✓ “the computer answers” under them. Below them is the line "Committed beside the spec, in examples/tictactoe/ail/app/play/shots/".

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

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Screenshot at the end of the check “win…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Screenshot at the end of the check “win…”">

**The screen it ended on**

<img src="final.png" width="480" alt="the screens: the final screen">
