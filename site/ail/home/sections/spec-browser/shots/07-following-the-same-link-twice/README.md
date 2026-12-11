# SpecBrowser · following the same link twice

✅ **Holds.** The page opened at #spec/tictactoe/app/play/play.ail.md and play.ail.md was picked. I then picked tictactoe.ail.md and clicked the Experience stop's link "Open the whole file in the spec browser ↓" to #spec/tictactoe/app/play/play.ail.md, the address the page already had. The spec browser scrolled back into view with the Tic-Tac-Toe demo tab picked, app/play/play.ail.md highlighted in the file list, and its source ("# Play area", "node PlayAGame : flow") in the editor.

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: go to /#spec/tictactoe/app/play/play.ail.md<br>
   <img src="step-02.png" width="512" alt="step 2: after: go to /#spec/tictactoe/app/play/play.ail.md">

3. after: scroll to “Browse the specs”<br>
   <img src="step-03.png" width="512" alt="step 3: after: scroll to “Browse the specs”">

4. after: click “tictactoe.ail.md”<br>
   <img src="step-04.png" width="512" alt="step 4: after: click “tictactoe.ail.md”">

5. after: click “Open the whole file in the spec browser…”<br>
   <img src="step-05.png" width="512" alt="step 5: after: click “Open the whole file in the spec browser…”">

**The screen it ended on**, after: wait 1.5 s

<img src="final.png" width="512" alt="following the same link twice: the final screen">
