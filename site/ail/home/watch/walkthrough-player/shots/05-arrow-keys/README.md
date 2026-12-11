# WalkthroughPlayer · arrow keys

✅ **Holds.** After ArrowRight on the focused "ail build" tab, "ail adopt" became the selected tab, showed the focus ring and the time read 1:38. After ArrowLeft, "ail build" is the selected tab again with the focus ring on it, and the player shows the build walkthrough (0:06 / 1:25).

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: arrow keys
Given the tab "ail build" has focus
When the visitor presses the right arrow key
Then the tab "ail adopt" is selected and has focus
When the visitor presses the left arrow key
Then the tab "ail build" is selected and has focus
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (3)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “ail build”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “ail build”">

3. after: press ArrowRight on “ail build”<br>
   <img src="step-03.png" width="512" alt="step 3: after: press ArrowRight on “ail build”">

**The screen it ended on**, after: press ArrowLeft

<img src="final.png" width="512" alt="arrow keys: the final screen">
