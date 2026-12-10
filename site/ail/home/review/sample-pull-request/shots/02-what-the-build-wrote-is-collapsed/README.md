# SamplePullRequest · what the build wrote is collapsed

✅ **Holds.** Inside the sample pull request, below the two screens ("perfect play ends in a draw", "watch again"), are three collapsed rows: "examples/tictactoe/src/gen/app/demo/watch-a-demo.tsx", "examples/tictactoe/checks/app/demo/watch-a-demo.test.tsx" and "examples/tictactoe/ail.lock.json". Each row shows only its path, "Generated files are not rendered by default." and "Load diff". No file contents appear below any of them; the pull request box ends right after the third row.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: what the build wrote is collapsed
Given the section is shown
Then the region named "Sample pull request" contains "examples/tictactoe/src/gen/app/demo/watch-a-demo.tsx", "examples/tictactoe/checks/app/demo/watch-a-demo.test.tsx" and "examples/tictactoe/ail.lock.json"
And none of their contents is shown
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (3)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: go to /#review<br>
   <img src="step-01.png" width="320" alt="step 1: before: go to /#review">

2. before: scroll to “Sample pull request”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Sample pull request”">

3. before: scroll to “examples/tictactoe/ail.lock.json”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “examples/tictactoe/ail.lock.json”">

**The screen it ended on**

<img src="final.png" width="480" alt="what the build wrote is collapsed: the final screen">
