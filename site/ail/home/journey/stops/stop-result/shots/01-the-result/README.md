# StopResult · the result

✅ **Holds.** Stop 8 (article stop-8) has the level 3 heading "The result: try to beat it." (seen when I scrolled to it). Its region "The promise, one last time" (scrolling to it found it) shows the indented line "4. The computer never loses.", with only "The computer never loses." highlighted in yellow. Below it, the stop reads "Turns into: Every square, word and move in this game comes from the spec above. Apart from a short index.html, none of its code was written by hand."

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the result
Given the page is open
Then the article "stop-8" has the level 3 heading "The result: try to beat it."
And the region named "The promise, one last time" shows "    4. The computer never loses." with "The computer never loses." highlighted
And the stop reads "Apart from a short index.html, none of its code was written by hand."
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “The result: try to beat it.”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “The result: try to beat it.”">

2. before: scroll to “The promise, one last time”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “The promise, one last time”">

**The screen it ended on**

<img src="final.png" width="480" alt="the result: the final screen">
