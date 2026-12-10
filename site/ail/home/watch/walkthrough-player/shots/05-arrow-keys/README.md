# WalkthroughPlayer · arrow keys

✅ **Holds.** ArrowRight on the focused 'ail build' tab selected 'ail adopt' and moved focus to it: it had the focus ring and the time read 0:06 / 1:38. ArrowLeft then selected 'ail build' again with the focus ring on it, and 'ail adopt' is plain. The player shows the build walkthrough at 0:06 / 1:25.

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

**Steps** (4)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Walkthrough player”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Walkthrough player”">

2. before: click “ail build”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “ail build”">

3. before: press ArrowRight on “ail build”<br>
   <img src="step-03.png" width="320" alt="step 3: before: press ArrowRight on “ail build”">

4. before: press ArrowLeft on “ail adopt”<br>
   <img src="step-04.png" width="320" alt="step 4: before: press ArrowLeft on “ail adopt”">

**The screen it ended on**

<img src="final.png" width="480" alt="arrow keys: the final screen">
