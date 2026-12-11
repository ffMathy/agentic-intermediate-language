# WalkPicture · nodes with no spec yet

✅ **Holds.** The PlayAGame box reads "the slice", and its label says "PlayAGame: the slice being adopted". The App box shows only "App" with a dotted outline and no word. The legend's first item is "no spec yet".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: nodes with no spec yet
Given the adopt walkthrough at its first chapter
Then the box of "PlayAGame" reads "the slice", and the box of "App" shows no word
And the legend includes "no spec yet"
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="nodes with no spec yet: the final screen">
