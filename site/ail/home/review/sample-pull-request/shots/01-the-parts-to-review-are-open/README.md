# SamplePullRequest · the parts to review are open

✅ **Holds.** The "Sample pull request" region shows the spec diff for "examples/tictactoe/ail/app/demo/demo.ail.md" with the added line "+    Scenario: watch again". After it come the README regions for "…/03-perfect-play-ends-in-a-draw/README.md" and then "…/04-watch-again/README.md". The second one has the heading "WatchADemo · watch again" and shows "Holds.". Its steps start with the image "step 1: before: click “Watch”", and the image "watch again: the final screen" appears after the steps, under "The screen it ended on".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the parts to review are open
Given the section is shown
Then the region named "Sample pull request" contains "examples/tictactoe/ail/app/demo/demo.ail.md"
And it contains "+    Scenario: watch again"
And it has the regions named "examples/tictactoe/ail/app/demo/shots/03-perfect-play-ends-in-a-draw/README.md" and "examples/tictactoe/ail/app/demo/shots/04-watch-again/README.md", in that order
And the second has the heading "WatchADemo · watch again", shows "Holds.", and shows the image named "step 1: before: click “Watch”" before the one named "watch again: the final screen"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (5)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: go to /#review<br>
   <img src="step-01.png" width="320" alt="step 1: before: go to /#review">

2. before: scroll to “Sample pull request”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Sample pull request”">

3. before: scroll to “WatchADemo · watch again”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “WatchADemo · watch again”">

4. before: scroll to “watch again: the final screen”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “watch again: the final screen”">

5. before: hover over “watch again: the final screen”<br>
   <img src="step-05.png" width="320" alt="step 5: before: hover over “watch again: the final screen”">

**The screen it ended on**

<img src="final.png" width="480" alt="the parts to review are open: the final screen">
