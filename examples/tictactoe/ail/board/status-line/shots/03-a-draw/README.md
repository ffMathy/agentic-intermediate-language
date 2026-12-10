# StatusLine · a draw

✅ **Holds.** The parts site shows StatusLine set up as a draw, and the status reads "It's a draw", as the scenario says.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a draw
Given the game is a draw
Then the status reads "It's a draw"
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="a draw: the final screen">
