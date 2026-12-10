# Stack · children keep their order

✅ **Holds.** In the Stack section on the #kit page, the three texts appear top to bottom as "a", "b", "c". That is the order they were given in, and the accessibility tree reads "a b c".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: children keep their order
Given the children "a", "b" and "c"
Then they appear in that order
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: go to /#kit<br>
   <img src="step-01.png" width="320" alt="step 1: before: go to /#kit">

**The screen it ended on**

<img src="final.png" width="480" alt="children keep their order: the final screen">
