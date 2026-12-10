# Readers · arrow keys

✅ **Holds.** After pressing ArrowLeft once on the focused "Stakeholder" tab, the "Engineer" tab is the picked one: it has the orange reader colour fill, "Stakeholder" and "Design" are plain, and the panel reads "SYSTEM LEVEL". Engineer also shows the focus ring (an outer outline), so focus moved to it with the selection, wrapping from the first tab to the last.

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

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “One spec, three readers”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “One spec, three readers”">

2. before: press ArrowLeft on “Stakeholder”<br>
   <img src="step-02.png" width="320" alt="step 2: before: press ArrowLeft on “Stakeholder”">

**The screen it ended on**

<img src="final.png" width="480" alt="arrow keys: the final screen">
