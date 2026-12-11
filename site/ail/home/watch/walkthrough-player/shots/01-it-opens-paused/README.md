# WalkthroughPlayer · it opens paused

✅ **Holds.** When the page opens, the player shows the "ail build" tab selected, the chapter heading "The spec changes, not code", "Chapter 1 of 10", the terminal line "$ ail build" and the time "0:06 / 1:25". The large "Play the walkthrough (1:25)" button covers the terminal, and the "Play" control button is shown. I saw all of these without pressing anything.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: it opens paused
Given the page is open
Then the tab "ail build" is selected and the chapter heading reads "The spec changes, not code"
And "Chapter 1 of 10" and the terminal line "$ ail build" are shown, and the time reads "0:06 / 1:25"
And the buttons "Play the walkthrough (1:25)" and "Play" are shown
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (5)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Watch it work”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Watch it work”">

2. before: scroll to “Walkthrough player”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Walkthrough player”">

3. before: scroll to “The spec changes, not code”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “The spec changes, not code”">

4. before: scroll to “ail build”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “ail build”">

5. before: scroll to “Play the walkthrough (1:25)”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “Play the walkthrough (1:25)”">

**The screen it ended on**

<img src="final.png" width="480" alt="it opens paused: the final screen">
