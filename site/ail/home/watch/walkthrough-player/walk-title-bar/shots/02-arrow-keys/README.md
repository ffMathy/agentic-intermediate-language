# WalkTitleBar · arrow keys

✅ **Holds.** After one right arrow press on the focused "ail build" tab, "ail adopt" is the picked tab: it has the dark picked background and "ail build" is muted. It also has the visible focus ring. The player now shows the adopt walkthrough: the "/ail:adopt ../legacy-tictactoe" command and the time 0:06 / 1:38. So the bar asked for "adopt" and focus moved to "ail adopt". I could only check "once" through its result: the tab changed to adopt one time.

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

**Steps** (3)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Watch it work”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Watch it work”">

2. before: scroll to “ail build”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “ail build”">

3. before: press ArrowRight on “ail build”<br>
   <img src="step-03.png" width="320" alt="step 3: before: press ArrowRight on “ail build”">

**The screen it ended on**

<img src="final.png" width="480" alt="arrow keys: the final screen">
