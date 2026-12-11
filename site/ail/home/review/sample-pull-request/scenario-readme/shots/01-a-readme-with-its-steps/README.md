# ScenarioReadme · a README with its steps

✅ **Holds.** The region named "examples/tictactoe/ail/app/demo/shots/04-watch-again/README.md" has the h4 "WatchADemo · watch again". It shows "✅ Holds. The board is empty again." and the images "step 1: before: click “Watch”", "step 2: 👁 watched, 0.2 s after click “Watch again”" and "watch again: the final screen", in that order.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a README with its steps
Given the path "examples/tictactoe/ail/app/demo/shots/04-watch-again/README.md", the node "WatchADemo", the test "watch again", a verdict that holds because "The board is empty again.", the steps "before: click “Watch”" and "👁 watched, 0.2 s after click “Watch again”" with image sources, and a final image source
Then the region named "examples/tictactoe/ail/app/demo/shots/04-watch-again/README.md" has the heading "WatchADemo · watch again"
And it shows "Holds." and "The board is empty again."
And it shows the images named "step 1: before: click “Watch”", "step 2: 👁 watched, 0.2 s after click “Watch again”" and "watch again: the final screen", in that order
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="a README with its steps: the final screen">
