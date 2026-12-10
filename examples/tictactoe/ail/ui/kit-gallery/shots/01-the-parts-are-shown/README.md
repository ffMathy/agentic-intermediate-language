# KitGallery · the parts are shown

✅ **Holds.** At /#kit the page shows region "Stack" (heading "Stack") and region "Segmented" (heading "Segmented"), and no game is shown.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the parts are shown
Given the gallery is open
Then it shows a section named "Stack" and one named "Segmented"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: go to /#kit<br>
   <img src="step-01.png" width="320" alt="step 1: before: go to /#kit">

**The screen it ended on**

<img src="final.png" width="480" alt="the parts are shown: the final screen">
