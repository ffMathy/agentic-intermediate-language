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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “One spec, three readers”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “One spec, three readers”">

3. after: press ArrowLeft on “Stakeholder”<br>
   <img src="step-03.png" width="512" alt="step 3: after: press ArrowLeft on “Stakeholder”">

**The screen it ended on**, after: scroll to “One spec, three readers”

<img src="final.png" width="512" alt="arrow keys: the final screen">
