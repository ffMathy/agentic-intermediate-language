# SamplePullRequest · the parts to review are open

✅ **Holds.** The 'Sample pull request' region contains the examples/tictactoe/ail/app/demo/demo.ail.md diff with the line '+    Scenario: watch again'. It then has the README regions for 03-perfect-play-ends-in-a-draw and 04-watch-again, in that order. The 04 README has the heading 'WatchADemo · watch again' and shows 'Holds.'. Its image 'step 1: at the start' comes first among the steps. The image 'watch again: the final screen' comes last, under 'The screen it ended on', after all the step images.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the parts to review are open
Given the section is shown
Then the region named "Sample pull request" contains "examples/tictactoe/ail/app/demo/demo.ail.md"
And it contains "+    Scenario: watch again"
And it has the regions named "examples/tictactoe/ail/app/demo/shots/03-perfect-play-ends-in-a-draw/README.md" and "examples/tictactoe/ail/app/demo/shots/04-watch-again/README.md", in that order
And the second has the heading "WatchADemo · watch again", shows "Holds.", and shows the image named "step 1: at the start" before the one named "watch again: the final screen"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (7)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “Sample pull request”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “Sample pull request”">

3. after: scroll to “examples/tictactoe/ail/app/demo/shots/0…”<br>
   <img src="step-03.png" width="512" alt="step 3: after: scroll to “examples/tictactoe/ail/app/demo/shots/0…”">

4. after: scroll to “WatchADemo · watch again”<br>
   <img src="step-04.png" width="512" alt="step 4: after: scroll to “WatchADemo · watch again”">

5. after: scroll to “watch again: the final screen”<br>
   <img src="step-05.png" width="512" alt="step 5: after: scroll to “watch again: the final screen”">

6. after: scroll to “examples/tictactoe/ail/app/demo/demo.ai…”<br>
   <img src="step-06.png" width="512" alt="step 6: after: scroll to “examples/tictactoe/ail/app/demo/demo.ai…”">

7. after: scroll to “WatchADemo · watch again”<br>
   <img src="step-07.png" width="512" alt="step 7: after: scroll to “WatchADemo · watch again”">

**The screen it ended on**, after: scroll to “watch again: the final screen”

<img src="final.png" width="512" alt="the parts to review are open: the final screen">
