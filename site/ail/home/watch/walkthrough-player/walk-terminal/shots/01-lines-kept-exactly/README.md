# WalkTerminal · lines kept exactly

✅ **Holds.** The region "Terminal output" shows exactly two lines: "$ ail build" and "✓ spec     no errors". The wide gap between "spec" and "no errors" is kept on screen, though the accessibility tree collapses it. The "$" prompt is in the thread colour while "ail build" is in the plain text colour, so the prompt is its own part. The header reads "terminal · examples/tictactoe".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: lines kept exactly
Given the place "terminal · examples/tictactoe" and the lines "$ ail build" and "✓ spec     no errors"
Then the region named "Terminal output" shows exactly those two lines, each on its own line, with their spaces kept
And the first line's prompt "$ " is a part of its own
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="lines kept exactly: the final screen">
