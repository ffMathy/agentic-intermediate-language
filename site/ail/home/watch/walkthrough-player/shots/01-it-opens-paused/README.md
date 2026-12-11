# WalkthroughPlayer · it opens paused

✅ **Holds.** Paused on open. The "ail build" tab is highlighted as selected, the title bar reads "0:06 / 1:25" and the terminal shows "$ ail build". The caption reads "Chapter 1 of 10" with the heading "The spec changes, not code". The large button "Play the walkthrough (1:25)" is over the stage and the "Play" control button is shown. I saw these across scrolls: the title bar, terminal and the start of the big button on earlier screens, the caption, Play button and end of the big button on this one.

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

**Steps** (7)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: click “Watch it work”<br>
   <img src="step-02.png" width="512" alt="step 2: after: click “Watch it work”">

3. after: scroll to “Walkthrough player”<br>
   <img src="step-03.png" width="512" alt="step 3: after: scroll to “Walkthrough player”">

4. after: scroll to “The spec changes, not code”<br>
   <img src="step-04.png" width="512" alt="step 4: after: scroll to “The spec changes, not code”">

5. after: scroll to “ail build”<br>
   <img src="step-05.png" width="512" alt="step 5: after: scroll to “ail build”">

6. after: scroll to “Play”<br>
   <img src="step-06.png" width="512" alt="step 6: after: scroll to “Play”">

7. after: scroll to “ail build”<br>
   <img src="step-07.png" width="512" alt="step 7: after: scroll to “ail build”">

**The screen it ended on**, after: scroll to “Chapter 1 of 10”

<img src="final.png" width="512" alt="it opens paused: the final screen">
