# SpecBrowser · opened from a link

✅ **Holds.** Opened at /#spec/tictactoe/app/play/play.ail.md, the 'Browse the specs' section shows the 'Tic-Tac-Toe demo' project button as picked (highlighted background, 'This website' muted). The file 'play.ail.md' under app/play/ is highlighted as picked in the tree, and the editor shows its source ('# Play area', 'node PlayAGame : flow').

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: opened from a link
Given the page address ends with "#spec/tictactoe/app/play/play.ail.md"
When the page opens
Then the project "Tic-Tac-Toe demo" and the file "app/play/play.ail.md" are shown as picked
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: go to /#spec/tictactoe/app/play/play.ail.md<br>
   <img src="step-02.png" width="512" alt="step 2: after: go to /#spec/tictactoe/app/play/play.ail.md">

**The screen it ended on**, after: scroll to “Browse the specs”

<img src="final.png" width="512" alt="opened from a link: the final screen">
