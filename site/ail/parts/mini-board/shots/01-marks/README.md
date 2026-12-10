# MiniBoard · marks

✅ **Holds.** The hero figure's small board matches the marks "X___O____": an X in the top-left square and an O in the centre. Exactly two marks are drawn, one X (blue) and one O (red), and the other seven squares are empty. The figure's accessible text also ends with just "X O".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: marks
Given the marks "X___O____"
Then exactly two marks are drawn: an X and an O
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="marks: the final screen">
