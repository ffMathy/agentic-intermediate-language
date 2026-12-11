# SamplePullRequest · what the build wrote is collapsed

✅ **Holds.** Inside the sample pull request, below the second scenario README, the collapsed rows list "examples/tictactoe/src/gen/app/demo/watch-a-demo.tsx", "examples/tictactoe/ail.lock.json", "examples/tictactoe/ail/app/demo/shots/shots.json" and "examples/tictactoe/ail/app/demo/shots/04-watch-again/step-01.png". Each row shows only its path, "Generated files are not rendered by default." and "Load diff". No code, JSON or image contents appear under any of them.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: what the build wrote is collapsed
Given the section is shown
Then the region named "Sample pull request" contains "examples/tictactoe/src/gen/app/demo/watch-a-demo.tsx", "examples/tictactoe/ail.lock.json", "examples/tictactoe/ail/app/demo/shots/shots.json" and "examples/tictactoe/ail/app/demo/shots/04-watch-again/step-01.png"
And none of their contents is shown
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “Sample pull request”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “Sample pull request”">

**The screen it ended on**, after: scroll to “examples/tictactoe/ail.lock.json”

<img src="final.png" width="512" alt="what the build wrote is collapsed: the final screen">
