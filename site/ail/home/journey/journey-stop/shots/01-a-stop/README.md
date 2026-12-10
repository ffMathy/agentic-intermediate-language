# JourneyStop · a stop

❌ **Does not hold.** The scenario gives a stop the props headline "System level", excerpt label "Spec excerpt" and turns-into text "Tests.". The only stop numbered 4 in the app has the heading "System level: one exact shape, one exact rule, examples that run.", the region "System-level spec excerpt" and the turns-into text "rules.ts, plus one unit test per example line. …". Where does the app show a stop with the Given's exact props? If none does, should this scenario be checked against stop 4's real props, so only the anatomy (id, marker, chip, reader, h3, excerpt region, "Turns into:" text) is judged?

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a stop
Given the number 4, the color "color.level.system", the depth "depth 3", the chip "SYSTEM", the reader "engineers", the headline "System level", the excerpt label "Spec excerpt" and the turns-into text "Tests."
Then an article with the id "stop-4" shows the marker "4", "SYSTEM", "Who reads this: engineers" and a level 3 heading "System level"
And it holds the region named "Spec excerpt" and the text "Turns into:" followed by "Tests."
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “System level: one exact shape, one exac…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “System level: one exact shape, one exac…”">

**The screen it ended on**

<img src="final.png" width="480" alt="a stop: the final screen">
