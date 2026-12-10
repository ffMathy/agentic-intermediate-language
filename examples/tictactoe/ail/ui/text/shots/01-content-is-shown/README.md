# Text · content is shown

✅ **Holds.** The part alone shows exactly the text "X wins!" (accessibility tree: text "X wins!"), in the bold status style, with nothing added.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: content is shown
Given the content "X wins!" in the status style
Then exactly that text is shown
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="content is shown: the final screen">
