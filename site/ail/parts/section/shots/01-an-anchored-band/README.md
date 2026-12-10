# Section · an anchored band

✅ **Holds.** The part renders a single region (section) element, named "Journey", whose content is "Hello", matching the band anchored as "journey". The id itself isn't exposed in the accessibility tree; the region and its "Hello" content are.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: an anchored band
Given the id "journey" and the child text "Hello"
Then a region element with the id "journey" contains "Hello"
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="an anchored band: the final screen">
