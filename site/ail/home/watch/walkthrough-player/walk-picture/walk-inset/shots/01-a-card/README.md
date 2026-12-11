# WalkInset · a card

✅ **Holds.** The card shows "Compile context: WatchADemo" as its label. Below it are "Target, design tokens, glossary" and "Why chain: TicTacToe → App", each in its own paragraph on its own line, in that order.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a card
Given a card labelled "Compile context: WatchADemo" with the lines "Target, design tokens, glossary" and "Why chain: TicTacToe → App"
Then "Compile context: WatchADemo" is shown, then those two lines, each on its own line
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="a card: the final screen">
