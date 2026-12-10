# SpecBrowser · following the same link twice

✅ **Holds.** it held when it was last performed

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: following the same link twice
Given the page address ends with "#spec/tictactoe/app/play/play.ail.md" and the page is open
When the visitor picks the file "tictactoe.ail.md"
And the visitor clicks a link on the page to "#spec/tictactoe/app/play/play.ail.md"
Then the file "app/play/play.ail.md" is shown as picked again
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “tictactoe.ail.md”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “tictactoe.ail.md”">

2. before: click “Open play”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Open play”">

**The screen it ended on**

<img src="final.png" width="480" alt="following the same link twice: the final screen">
