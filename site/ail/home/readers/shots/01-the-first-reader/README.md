# Readers · the first reader

✅ **Holds.** With the page freshly open, the tab "Stakeholder" is shown picked, filled green while "Design" and "Engineer" are plain. The panel under the tabs shows "PRODUCT LEVEL" with the stakeholder text "Reads the six promises at the top…".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the first reader
Given the page is open
Then the tab "Stakeholder" is selected
And the panel shows "PRODUCT LEVEL"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: scroll to “One spec, three readers”

<img src="final.png" width="512" alt="the first reader: the final screen">
