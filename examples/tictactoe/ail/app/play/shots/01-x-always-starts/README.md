# PlayAGame · X always starts

✅ **Holds.** On a fresh game (app just opened, all nine squares empty, Play mode, Friend opponent), the status line reads "X's turn".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: X always starts
Given a new game
Then the status says "X's turn"
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="X always starts: the final screen">
