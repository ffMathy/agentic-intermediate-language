# Segmented · picking another option

✅ **Holds.** After one click on "Computer", the gallery's log reads "Asked for: computer" with exactly one entry, so that option's value was asked for once. The radiogroup "Opponent" still has "Friend" checked (aria-checked, white picked background) and "Computer" unchecked, because the gallery keeps passing "Friend" as the value.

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

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: go to /#kit<br>
   <img src="step-01.png" width="320" alt="step 1: before: go to /#kit">

2. before: click “Computer”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Computer”">

**The screen it ended on**

<img src="final.png" width="480" alt="picking another option: the final screen">
