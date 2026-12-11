# ReviewSection · what a reviewer reads

✅ **Holds.** Going to /#review lands on the section showing the level 2 heading "Review the spec and the screens. That's all.", so the section with id "review" has that heading. Scrolling to "Sample pull request" finds that element and shows the sample pull request card ("Let viewers watch the demo again", the spec diff and its screens) inside that section.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: what a reviewer reads
Given the page is open
Then the section with the id "review" has the level 2 heading "Review the spec and the screens. That's all."
And it has a region named "Sample pull request"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (4)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Review the spec and the screens. That's…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Review the spec and the screens. That's…”">

2. before: go to /#review<br>
   <img src="step-02.png" width="320" alt="step 2: before: go to /#review">

3. before: scroll to “Sample pull request”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “Sample pull request”">

4. before: scroll to “Sample pull request”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “Sample pull request”">

**The screen it ended on**

<img src="final.png" width="480" alt="what a reviewer reads: the final screen">
