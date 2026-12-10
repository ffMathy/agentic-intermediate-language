# StopResult · the result

✅ **Holds.** Stop 7 shows the heading "The result: try to beat it." (reached through the #stop-7 link; the other stops' headings are level 3 in the tree). Below the game, the code block shows "4. The computer never loses." with "The computer never loses." highlighted. The note reads "Turns into: Every square, word and move in this game comes from the spec above. Apart from a short index.html, none of its code was written by hand."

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

**Steps** (6)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “The result: try to beat it.”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “The result: try to beat it.”">

2. before: scroll to “The promise, one last time”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “The promise, one last time”">

3. before: scroll to “The result: try to beat it.”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “The result: try to beat it.”">

4. before: click “7 Play”<br>
   <img src="step-04.png" width="320" alt="step 4: before: click “7 Play”">

5. before: scroll to “The result: try to beat it.”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “The result: try to beat it.”">

6. before: make the window 1024 × 1600<br>
   <img src="step-06.png" width="320" alt="step 6: before: make the window 1024 × 1600">

**The screen it ended on**

<img src="final.png" width="480" alt="the result: the final screen">
