# BoardView · the winning line stands out

✅ **Holds.** Only the three top-row X squares have the yellow highlight background; the O squares and empty squares in rows 2 and 3 keep the plain grey. All nine square buttons are disabled in the accessibility tree, so none can be picked, and the page shows "Asked for: nothing".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the winning line stands out
Given X has won with the top row
Then exactly the three top-row squares are highlighted
And no square can be picked
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="512" alt="the winning line stands out: the final screen">
