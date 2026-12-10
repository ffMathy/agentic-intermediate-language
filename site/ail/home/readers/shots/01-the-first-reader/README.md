# Readers · the first reader

✅ **Holds.** With the page freshly open, the Readers tabs show "Stakeholder" picked: it has the filled green (product-level colour) background, and "Design" and "Engineer" have the plain style. The panel under the tabs shows "PRODUCT LEVEL" followed by the stakeholder text "Reads the six promises at the top…".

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

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “One spec, three readers”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “One spec, three readers”">

**The screen it ended on**

<img src="final.png" width="480" alt="the first reader: the final screen">
