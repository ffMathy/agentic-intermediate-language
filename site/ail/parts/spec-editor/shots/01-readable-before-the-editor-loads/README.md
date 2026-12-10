# SpecEditor · readable before the editor loads

✅ **Holds.** The page has a region named "Source of a.ail.md". It shows line 1 as "node A : fn   level: 3-system", in the code editor with AIL colours.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: readable before the editor loads
Given the text "node A : fn   level: 3-system" and the label "Source of a.ail.md"
Then the region named "Source of a.ail.md" contains "node A : fn   level: 3-system"
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="readable before the editor loads: the final screen">
