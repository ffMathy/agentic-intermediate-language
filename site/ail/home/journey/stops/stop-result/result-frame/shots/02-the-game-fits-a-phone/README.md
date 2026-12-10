# ResultFrame · the game fits a phone

✅ **Holds.** it held when it was last performed

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the game fits a phone
Given the viewport is 375px wide
When the stop is shown
Then the frame titled "Tic-Tac-Toe, built from its AIL spec" is 520px tall
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="the game fits a phone: the final screen">
