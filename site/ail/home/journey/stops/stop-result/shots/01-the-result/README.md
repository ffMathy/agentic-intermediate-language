# StopResult · the result

✅ **Holds.** Stop 7 has the heading "The result: try to beat it.", and every stop heading is level 3, inside an article linked as #stop-7. The region "The promise, one last time" shows "4. The computer never loses." with only "The computer never loses." highlighted. The stop's 'Turns into' reads "Every square, word and move in this game comes from the spec above. Apart from a short index.html, none of its code was written by hand."

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the result
Given the page is open
Then the article "stop-7" has the level 3 heading "The result: try to beat it."
And the region named "The promise, one last time" shows "    4. The computer never loses." with "The computer never loses." highlighted
And the stop reads "Apart from a short index.html, none of its code was written by hand."
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “The result: try to beat it.”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “The result: try to beat it.”">

**The screen it ended on**, after: scroll to “The promise, one last time”

<img src="final.png" width="512" alt="the result: the final screen">
