# SpecBrowser · the demo's spec is shown first

✅ **Holds.** it held when it was last performed

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the demo's spec is shown first
Given the page is open
Then the project "Tic-Tac-Toe demo" is shown as picked
And the file "tictactoe.ail.md" is shown as picked
And the region named "Source of tictactoe.ail.md" contains "node TicTacToe : system"
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="the demo's spec is shown first: the final screen">
