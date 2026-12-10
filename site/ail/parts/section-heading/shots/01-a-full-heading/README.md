# SectionHeading · a full heading

✅ **Holds.** A level 2 heading reads "Follow one sentence all the way down". The eyebrow "THE JOURNEY" is shown directly above it and the lead "Read on." directly below it, in the order eyebrow, heading, lead.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a full heading
Given the eyebrow "THE JOURNEY", the text "Follow one sentence all the way down" and the lead "Read on."
Then a level 2 heading reads "Follow one sentence all the way down"
And "THE JOURNEY" is shown above it and "Read on." below it
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="a full heading: the final screen">
