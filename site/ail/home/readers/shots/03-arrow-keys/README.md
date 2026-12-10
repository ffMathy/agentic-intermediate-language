# Readers · arrow keys

✅ **Holds.** After clicking "Stakeholder" and pressing the left arrow on it, the "Specialist" tab has the picked dark red background and a focus ring around it. "Stakeholder" shows the plain style. The panel below now reads "SPECIALIST LEVEL", so the selection wrapped from the first tab to the last and focus moved with it.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: arrow keys
Given the tab "Stakeholder" has focus
When the visitor presses the left arrow key
Then the tab "Specialist" is selected and has focus
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “One spec, four readers”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “One spec, four readers”">

2. before: press ArrowLeft on “Stakeholder”<br>
   <img src="step-02.png" width="320" alt="step 2: before: press ArrowLeft on “Stakeholder”">

**The screen it ended on**

<img src="final.png" width="480" alt="arrow keys: the final screen">
