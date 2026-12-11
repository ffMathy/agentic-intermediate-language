# Stack · children keep their order

✅ **Holds.** The Stack shows its children "a", "b" and "c" from top to bottom in that order, and the accessibility tree reads "a b c".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: children keep their order
Given the children "a", "b" and "c"
Then they appear in that order
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="512" alt="children keep their order: the final screen">
