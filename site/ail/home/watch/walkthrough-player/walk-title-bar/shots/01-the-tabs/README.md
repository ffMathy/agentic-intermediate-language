# WalkTitleBar · the tabs

✅ **Holds.** The player's title bar shows three window dots, then the tabs "ail build" and "ail adopt" in that order. The tablist "Walkthroughs" and both tabs could be found and hovered. Only "ail build" has the picked background, and "ail adopt" is plain. At the right end the bar shows "0:06 / 1:25". Caveat: the accessibility tree was cut off before the player, so the selected tab was judged by its highlight, not by aria-selected.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the tabs
Given the tab "build" and the times "0:06" and "1:25"
Then the tablist named "Walkthroughs" has the tabs "ail build" and "ail adopt", in that order, and only "ail build" is selected
And "0:06 / 1:25" is shown
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (3)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Watch it work”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Watch it work”">

2. before: scroll to “Walkthroughs”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Walkthroughs”">

3. before: hover over “Walkthroughs”<br>
   <img src="step-03.png" width="320" alt="step 3: before: hover over “Walkthroughs”">

**The screen it ended on**

<img src="final.png" width="480" alt="the tabs: the final screen">
