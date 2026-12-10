# ResultFrame · the game is embedded

✅ **Holds.** it held when it was last performed

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the game is embedded
Given the stop is shown
Then a frame titled "Tic-Tac-Toe, built from its AIL spec" shows "./demo/"
And the link "Open the game full screen ↗" leads to "./demo/"
And the hint reads "Pick “Computer”, then play as X"
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="the game is embedded: the final screen">
