# Readers · arrow keys

✅ **Holds.** After clicking "Stakeholder" and pressing ArrowLeft once, the selection wrapped to "Engineer". It has the picked fill and a visible focus ring, "Stakeholder" is shown unpicked, and the panel reads "SYSTEM LEVEL".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: arrow keys
Given the tab "Stakeholder" has focus
When the visitor presses the left arrow key
Then the tab "Engineer" is selected and has focus
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (3)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “One spec, three readers”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “One spec, three readers”">

2. before: press ArrowLeft on “Stakeholder”<br>
   <img src="step-02.png" width="320" alt="step 2: before: press ArrowLeft on “Stakeholder”">

3. before: scroll to “One spec, three readers”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “One spec, three readers”">

**The screen it ended on**

<img src="final.png" width="480" alt="arrow keys: the final screen">
