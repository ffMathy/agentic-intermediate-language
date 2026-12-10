# SpecBrowser · opened from a link

✅ **Holds.** it held when it was last performed

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: opened from a link
Given the page address ends with "#spec/tictactoe/app/play/play.ail.md"
When the page opens
Then the project "Tic-Tac-Toe demo" and the file "app/play/play.ail.md" are shown as picked
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="opened from a link: the final screen">
