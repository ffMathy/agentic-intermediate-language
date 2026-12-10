# SamplePullRequest · the parts to review are open

✅ **Holds.** The "Sample pull request" region shows the file examples/tictactoe/ail/app/demo/demo.ail.md and its diff line "+    Scenario: watch again". Both images were found by their alt text, "Screenshot at the end of the check “perfect play ends in a draw”" and "Screenshot at the end of the check “watch again”". The screens grid shows the perfect-play screenshot first (left, captioned ✓ “perfect play ends in a draw”) and the watch-again screenshot second (right, captioned ✓ “watch again”).

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the parts to review are open
Given the section is shown
Then the region named "Sample pull request" contains "examples/tictactoe/ail/app/demo/demo.ail.md"
And it contains "+    Scenario: watch again"
And it shows the images named "Screenshot at the end of the check “perfect play ends in a draw”" and "Screenshot at the end of the check “watch again”", in that order
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (4)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Sample pull request”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Sample pull request”">

2. before: scroll to “Let viewers watch the demo again”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Let viewers watch the demo again”">

3. before: scroll to “Screenshot at the end of the check “wat…”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “Screenshot at the end of the check “wat…”">

4. before: scroll to “Screenshot at the end of the check “per…”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “Screenshot at the end of the check “per…”">

**The screen it ended on**

<img src="final.png" width="480" alt="the parts to review are open: the final screen">
