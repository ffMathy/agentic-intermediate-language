# SpecBrowser · opened from a link

✅ **Holds.** Opened at #spec/tictactoe/app/play/play.ail.md, the page scrolled to the "Browse the specs" section. In the title bar the "Tic-Tac-Toe demo" project button has the picked background and "This website" does not. In the file list, "play.ail.md" under app/play/ is highlighted with the accent bar. The editor shows that file, starting "# Play area" with "node PlayAGame : flow".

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

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: go to /#spec/tictactoe/app/play/play.ail.md<br>
   <img src="step-01.png" width="320" alt="step 1: before: go to /#spec/tictactoe/app/play/play.ail.md">

2. before: wait 1.5 s<br>
   <img src="step-02.png" width="320" alt="step 2: before: wait 1.5 s">

**The screen it ended on**

<img src="final.png" width="480" alt="opened from a link: the final screen">
