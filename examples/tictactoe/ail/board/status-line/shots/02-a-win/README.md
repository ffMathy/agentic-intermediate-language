# StatusLine · a win

✅ **Holds.** The part, set up with X as the winner, shows the single status text "X wins!" (the accessibility tree reads "X wins!"), matching the scenario's Then.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a win
Given X has won
Then the status reads "X wins!"
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="a win: the final screen">
