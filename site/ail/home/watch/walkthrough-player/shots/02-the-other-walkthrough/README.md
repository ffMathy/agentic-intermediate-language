# WalkthroughPlayer · the other walkthrough

✅ **Holds.** After picking "ail adopt", that tab is shown selected (highlighted) and "ail build" is not. The chapter reads "Chapter 1 of 10" with the heading "An old app, no spec", and the title bar's time reads "0:06 / 1:38". The accessibility tree was cut short before the tabs, so I judged which tab is selected from the screen.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the other walkthrough
Given the page is open
When the visitor picks the tab "ail adopt"
Then the tab "ail adopt" is selected and "ail build" is not
And the chapter heading reads "An old app, no spec" and the time reads "0:06 / 1:38"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (5)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Walkthrough player”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Walkthrough player”">

2. before: click “ail adopt”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “ail adopt”">

3. before: scroll to “An old app, no spec”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “An old app, no spec”">

4. before: scroll to “ail adopt”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “ail adopt”">

5. before: make the window 1024 × 1400<br>
   <img src="step-05.png" width="320" alt="step 5: before: make the window 1024 × 1400">

**The screen it ended on**

<img src="final.png" width="480" alt="the other walkthrough: the final screen">
