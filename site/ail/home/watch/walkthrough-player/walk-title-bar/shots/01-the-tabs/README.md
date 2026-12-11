# WalkTitleBar · the tabs

✅ **Holds.** The tablist "Walkthroughs" holds the tabs "ail build" and "ail adopt", in that order. Only "ail build" is selected. The bar shows "0:06 / 1:25" at its right end.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the tabs
Given the tab "build" and the times "0:06" and "1:25"
Then the tablist named "Walkthroughs" has the tabs "ail build" and "ail adopt", in that order, and only "ail build" is selected
And "0:06 / 1:25" is shown
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="512" alt="the tabs: the final screen">
