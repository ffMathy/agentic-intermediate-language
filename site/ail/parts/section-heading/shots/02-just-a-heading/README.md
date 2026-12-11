# SectionHeading · just a heading

✅ **Holds.** The only element is a level 2 heading reading "Start in two minutes". The accessibility tree and the screen show no eyebrow, no lead and nothing else.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: just a heading
Given only the text "Start in two minutes"
Then a level 2 heading reads "Start in two minutes" and nothing else is shown
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="512" alt="just a heading: the final screen">
