# ScenarioReadme · a verdict that does not hold

✅ **Holds.** The README's verdict paragraph reads "❌ Does not hold. The board is empty again.". It shows "Does not hold." and not the holding verdict "✅ Holds.".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a verdict that does not hold
Given the same README, but with a verdict that does not hold
Then it shows "Does not hold." and not "Holds."
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="a verdict that does not hold: the final screen">
