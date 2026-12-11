# ReviewSection · what a reviewer reads

✅ **Holds.** Opening /#review lands on the section headed "Review the spec and the screens. That's all.", styled like the page's other level 2 section headings. Below it is the region "Sample pull request", which step 4 scrolled to by name, showing the PR "Let viewers watch the demo again". The tree was cut short before this section, so the heading's level comes from the screen, not the tree.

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

**Steps** (5)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “Review the spec and the screens. That's…”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “Review the spec and the screens. That's…”">

3. after: go to /#review<br>
   <img src="step-03.png" width="512" alt="step 3: after: go to /#review">

4. after: scroll to “Let viewers watch the demo again”<br>
   <img src="step-04.png" width="512" alt="step 4: after: scroll to “Let viewers watch the demo again”">

5. after: scroll to “Sample pull request”<br>
   <img src="step-05.png" width="512" alt="step 5: after: scroll to “Sample pull request”">

**The screen it ended on**, after: go to /#review

<img src="final.png" width="512" alt="what a reviewer reads: the final screen">
