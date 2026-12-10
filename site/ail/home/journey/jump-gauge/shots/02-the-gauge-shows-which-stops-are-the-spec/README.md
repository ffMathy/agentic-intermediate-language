# JumpGauge · the gauge shows which stops are the spec

✅ **Holds.** In the navigation "Journey stops", the accessibility tree has the text "The spec: four levels" right after "1 Idea" and before the link "2 Product". It has the text "What it becomes" after "5 Specialist" and before the link "6 Build". On screen these show as the labels "THE SPEC: FOUR LEVELS" above pills 2–5 and "WHAT IT BECOMES" above pills 6–8.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the gauge shows which stops are the spec
Given the page is open
Then the navigation named "Journey stops" shows the text "The spec: four levels" before the link "2 Product" and the text "What it becomes" before the link "6 Build"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Journey stops”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Journey stops”">

**The screen it ended on**

<img src="final.png" width="480" alt="the gauge shows which stops are the spec: the final screen">
