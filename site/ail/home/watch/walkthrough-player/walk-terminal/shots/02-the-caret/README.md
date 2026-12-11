# WalkTerminal · the caret

✅ **Holds.** The "Terminal output" region shows the single line "· WatchADemo: an agent performs its scenarios in the app (http://localhost:4173)", followed directly by one yellow block caret at its end. No other caret appears anywhere in the terminal.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the caret
Given the lines "· WatchADemo: an agent performs its scenarios in the app (http://localhost:4173)" and a caret
Then exactly one caret is shown, after that line
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="the caret: the final screen">
