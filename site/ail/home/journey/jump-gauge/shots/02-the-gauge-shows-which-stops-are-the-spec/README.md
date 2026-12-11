# JumpGauge · the gauge shows which stops are the spec

✅ **Holds.** The navigation "Journey stops" lists "1 Idea", then the text "The spec: three levels" before "2 Product", and the text "What it becomes" before "5 Build". On screen the labels "THE SPEC: THREE LEVELS" and "WHAT IT BECOMES" sit above pill 2 and pill 5.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the gauge shows which stops are the spec
Given the page is open
Then the navigation named "Journey stops" shows the text "The spec: three levels" before the link "2 Product" and the text "What it becomes" before the link "5 Build"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “2 Product”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “2 Product”">

**The screen it ended on**

<img src="final.png" width="480" alt="the gauge shows which stops are the spec: the final screen">
