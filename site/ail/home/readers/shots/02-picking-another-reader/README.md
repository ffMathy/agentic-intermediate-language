# Readers · picking another reader

✅ **Holds.** After clicking "Engineer", that tab is filled in its level color (orange). "Stakeholder" and "Design" have the plain surface style, so Stakeholder is not selected. The panel under the tabs shows "SYSTEM LEVEL", followed by the engineer text "Reads everything down to the contracts and the algorithms…".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: picking another reader
Given the page is open
When the visitor picks the tab "Engineer"
Then the tab "Engineer" is selected and "Stakeholder" is not
And the panel shows "SYSTEM LEVEL"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “One spec, three readers”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “One spec, three readers”">

2. before: click “Engineer”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Engineer”">

**The screen it ended on**

<img src="final.png" width="480" alt="picking another reader: the final screen">
