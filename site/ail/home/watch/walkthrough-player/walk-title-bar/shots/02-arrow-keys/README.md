# WalkTitleBar · arrow keys

✅ **Holds.** After one ArrowRight on the focused "ail build" tab, the page shows "Asked for: adopt" exactly once. The "ail adopt" tab has the focus ring (an orange outline on the screen) and is now the selected tab.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: arrow keys
Given the tab "build", with the tab "ail build" focused
When the visitor presses the right arrow key
Then the bar asks for the tab "adopt", once, and the tab "ail adopt" has focus
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: press ArrowRight on “ail build”<br>
   <img src="step-01.png" width="320" alt="step 1: before: press ArrowRight on “ail build”">

**The screen it ended on**

<img src="final.png" width="480" alt="arrow keys: the final screen">
