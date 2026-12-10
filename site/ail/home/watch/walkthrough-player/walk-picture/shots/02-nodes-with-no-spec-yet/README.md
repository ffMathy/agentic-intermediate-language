# WalkPicture · nodes with no spec yet

✅ **Holds.** In the picture the box of "PlayAGame" has a dashed highlighted outline and reads "the slice". The box of "App" has a dotted outline and shows only its name, with no word. The image name says "App: no spec yet". The legend lists "no spec yet", then "the slice being adopted".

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
