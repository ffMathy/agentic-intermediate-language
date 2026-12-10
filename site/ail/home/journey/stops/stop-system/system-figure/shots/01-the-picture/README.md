# SystemFigure · the picture

✅ **Holds.** In stop 4 (System) an img named "A board goes into the one rule and comes out as won, draw or playing" is shown. Its text includes "won · X", "draw" and "playing", and the screenshot shows the three answer pills.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the picture
Given the stop is shown
Then an image named "A board goes into the one rule and comes out as won, draw or playing" is shown
And it contains the texts "won · X", "draw" and "playing"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “A board goes into the one rule and come…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “A board goes into the one rule and come…”">

**The screen it ended on**

<img src="final.png" width="480" alt="the picture: the final screen">
