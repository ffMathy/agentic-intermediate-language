# Readers · picking another reader

✅ **Holds.** After clicking "Engineer", that tab shows the picked style (filled with the system colour) and "Stakeholder" shows the plain unpicked style. The panel under the tabs shows "SYSTEM LEVEL" and "Reads everything down to the contracts and the algorithms…".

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “One spec, three readers”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “One spec, three readers”">

**The screen it ended on**, after: click “Engineer”

<img src="final.png" width="512" alt="picking another reader: the final screen">
