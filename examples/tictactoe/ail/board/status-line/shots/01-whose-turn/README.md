# StatusLine · whose turn

✅ **Holds.** The parts site, set up with O to move, shows the status "O's turn" (the O in red), as the scenario says.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: whose turn
Given it is O's turn
Then the status reads "O's turn"
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="512" alt="whose turn: the final screen">
