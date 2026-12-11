# JourneyStop · a stop

✅ **Holds.** Opening #stop-4 scrolls straight to the article, so its id is "stop-4". It shows the marker "4" on the rail, the chip "SYSTEM", "Who reads this: engineers" and a level 3 heading "System level". It also holds the region "Spec excerpt" and the paragraph "Turns into: Tests."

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

1. before: go to /home/journey/journey-stop/a-stop#stop-4<br>
   <img src="step-01.png" width="320" alt="step 1: before: go to /home/journey/journey-stop/a-stop#stop-4">

**The screen it ended on**

<img src="final.png" width="480" alt="a stop: the final screen">
