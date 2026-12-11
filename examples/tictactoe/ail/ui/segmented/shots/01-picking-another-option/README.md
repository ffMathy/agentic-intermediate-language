# Segmented · picking another option

✅ **Holds.** After clicking "Computer", the page shows a single "Asked for: computer", so the value was asked for once. "Friend" still has aria-checked and the picked look (white background, bold), and "Computer" stays muted.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: picking another option
Given the options "Friend" and "Computer", with "Friend" picked
When "Computer" is picked
Then the value of "Computer" is asked for, once
And "Friend" still shows as picked
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: click “Computer”

<img src="final.png" width="512" alt="picking another option: the final screen">
