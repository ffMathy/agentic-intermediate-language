# WalkthroughPlayer · the other walkthrough

✅ **Holds.** After picking "ail adopt", that tab is highlighted as the selected tab and "ail build" is not. The title bar's time reads "0:06 / 1:38". The chapter heading read "An old app, no spec" when I scrolled to it in step 3.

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “Walkthrough player”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “Walkthrough player”">

3. after: click “ail adopt”<br>
   <img src="step-03.png" width="512" alt="step 3: after: click “ail adopt”">

4. after: scroll to “An old app, no spec”<br>
   <img src="step-04.png" width="512" alt="step 4: after: scroll to “An old app, no spec”">

5. after: scroll to “Walkthrough player”<br>
   <img src="step-05.png" width="512" alt="step 5: after: scroll to “Walkthrough player”">

**The screen it ended on**, after: scroll to “ail adopt”

<img src="final.png" width="512" alt="the other walkthrough: the final screen">
