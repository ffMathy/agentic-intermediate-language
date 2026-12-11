# ProofScreens · the screens

✅ **Holds.** In stop 6 (Proof), the accessibility tree lists the images "Screenshot at the end of the check “winning”" and then "Screenshot at the end of the check “the computer answers”", in that order, each with its ✓ caption. The screen shows the line "Committed beside the spec, in examples/tictactoe/ail/app/play/shots/" under them.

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

1. before: scroll to “Proof: the verify line becomes a test t…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Proof: the verify line becomes a test t…”">

**The screen it ended on**

<img src="final.png" width="480" alt="the screens: the final screen">
