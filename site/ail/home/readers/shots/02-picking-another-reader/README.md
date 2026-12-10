# Readers · picking another reader

✅ **Holds.** After clicking "Specialist", that tab has the picked style (filled crimson background, light text). "Stakeholder" has the plain style (surface background, dark text). The panel under the tabs reads "SPECIALIST LEVEL" with the text "Reads the algorithm, its invariant and how it is proved: full minimax, memoized by board, checked against every possible game."

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: picking another reader
Given the page is open
When the visitor picks the tab "Specialist"
Then the tab "Specialist" is selected and "Stakeholder" is not
And the panel shows "SPECIALIST LEVEL"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “One spec, four readers”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “One spec, four readers”">

2. before: click “Specialist”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “Specialist”">

**The screen it ended on**

<img src="final.png" width="480" alt="picking another reader: the final screen">
