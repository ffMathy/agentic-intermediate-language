# SpecBrowser · following the same link twice

✅ **Holds.** The page opened at #spec/tictactoe/app/play/play.ail.md. I then picked "tictactoe.ail.md" and clicked the journey's stop-3 link "Open the whole file in the spec browser ↓", which points to #spec/tictactoe/app/play/play.ail.md. Afterwards the spec browser shows "Tic-Tac-Toe demo" as the picked project. In the file list, app/play/play.ail.md is highlighted as picked. The editor shows its source, starting "# Play area" and "Two people, or one person and the computer, play a game."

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

**Steps** (5)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: go to /#spec/tictactoe/app/play/play.ail.md<br>
   <img src="step-01.png" width="320" alt="step 1: before: go to /#spec/tictactoe/app/play/play.ail.md">

2. before: scroll to “Browse the specs”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Browse the specs”">

3. before: click “tictactoe.ail.md”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “tictactoe.ail.md”">

4. before: click “Open the whole file in the spec browser…”<br>
   <img src="step-04.png" width="320" alt="step 4: before: click “Open the whole file in the spec browser…”">

5. before: scroll to “Browse the specs”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “Browse the specs”">

**The screen it ended on**

<img src="final.png" width="480" alt="following the same link twice: the final screen">
