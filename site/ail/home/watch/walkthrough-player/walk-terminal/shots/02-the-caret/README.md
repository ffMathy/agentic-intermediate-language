# WalkTerminal · the caret

✅ **Holds.** The "Terminal output" region shows the single line "· App: deriving checks from its scenarios", and one block caret follows right after its last character. No other caret appears on the screen.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the caret
Given the lines "· App: deriving checks from its scenarios" and a caret
Then exactly one caret is shown, after that line
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="the caret: the final screen">
