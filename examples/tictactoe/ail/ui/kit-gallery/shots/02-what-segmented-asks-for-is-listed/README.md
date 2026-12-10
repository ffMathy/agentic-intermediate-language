# KitGallery · what Segmented asks for is listed

✅ **Holds.** After clicking "Computer" in the Segmented section, the text below it reads "Asked for: computer", so the list reads "computer". "Friend" is still the picked option.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: what Segmented asks for is listed
Given the gallery is open
When "Computer" is picked in the Segmented section
Then the list below it reads "computer"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: go to /#kit<br>
   <img src="step-01.png" width="320" alt="step 1: before: go to /#kit">

2. before: click “Computer”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Computer”">

**The screen it ended on**

<img src="final.png" width="480" alt="what Segmented asks for is listed: the final screen">
