# JourneyStop · a stop

✅ **Holds.** The page shows one article. Its rail marker reads "4" (seen in the screenshot; the tree hides it), followed by the chip "SYSTEM", the text "Who reads this: engineers" and a level 3 heading "System level". It holds the region "Spec excerpt" and the paragraph "Turns into: Tests.". Not confirmed: neither the screen nor the tree shows the article's id, so its id "stop-4" could not be checked.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a stop
Given the number 4, the color "color.level.system", the depth "depth 3", the chip "SYSTEM", the reader "engineers", the headline "System level", the excerpt label "Spec excerpt" and the turns-into text "Tests."
Then an article with the id "stop-4" shows the marker "4", "SYSTEM", "Who reads this: engineers" and a level 3 heading "System level"
And it holds the region named "Spec excerpt" and the text "Turns into:" followed by "Tests."
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="a stop: the final screen">
