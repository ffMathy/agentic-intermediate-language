# JumpGauge · the gauge shows which stops are the spec

✅ **Holds.** In the navigation "Journey stops", the accessibility tree lists the link "1 Idea", then the text "The spec: three levels", then the links "2 Product" to "4 System", then the text "What it becomes", then the links "5 Build" to "7 Play". On screen, the label "THE SPEC: THREE LEVELS" (uppercased by CSS) sits above the pills 2 Product, 3 Experience and 4 System. The label "WHAT IT BECOMES" sits above 5 Build, 6 Proof and 7 Play.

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

1. before: scroll to “Journey stops”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Journey stops”">

**The screen it ended on**

<img src="final.png" width="480" alt="the gauge shows which stops are the spec: the final screen">
