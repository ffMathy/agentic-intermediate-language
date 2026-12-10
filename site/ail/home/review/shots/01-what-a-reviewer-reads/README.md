# ReviewSection · what a reviewer reads

✅ **Holds.** Going to /#review jumps to this section, which shows the heading "Review the spec and the screens. That's all." in the same section-heading style as the page's other level 2 headings (e.g. "Between a prompt and the code, there is nothing to review." [level=2]). Role-based scrolls found the region named "Sample pull request"; on screen it is the sample PR card "Let viewers watch the demo again", right below the heading in this section.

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

**Steps** (7)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Review the spec and the screens. That's…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Review the spec and the screens. That's…”">

2. before: go to /#review<br>
   <img src="step-02.png" width="320" alt="step 2: before: go to /#review">

3. before: scroll to “Let viewers watch the demo again”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “Let viewers watch the demo again”">

4. before: scroll to “Sample pull request”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “Sample pull request”">

5. before: scroll to “Review the spec and the screens. That's…”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “Review the spec and the screens. That's…”">

6. before: scroll to “Sample pull request”<br>
   <img src="step-06.png" width="320" alt="step 6: before: scroll to “Sample pull request”">

7. before: scroll to “Review the spec and the screens. That's…”<br>
   <img src="step-07.png" width="320" alt="step 7: before: scroll to “Review the spec and the screens. That's…”">

**The screen it ended on**

<img src="final.png" width="480" alt="what a reviewer reads: the final screen">
