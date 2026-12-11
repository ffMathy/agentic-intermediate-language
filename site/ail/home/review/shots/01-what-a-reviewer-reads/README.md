# ReviewSection · what a reviewer reads

✅ **Holds.** After going to /#review, the section shows the heading "Review the spec and the screens. That's all." under "REVIEWING A CHANGE", with the sample pull request "Let viewers watch the demo again" below it. The tree I could see is cut off before this section, so I couldn't read the heading's level or the region's name in it. Scrolling to the heading by role heading and that exact name, and to the region by role region and the name "Sample pull request", both succeeded. The heading looks the same as the page's other level-2 section headings, but its level 2 is inferred from that, not read from the tree.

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

**Steps** (8)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: go to /#review<br>
   <img src="step-01.png" width="320" alt="step 1: before: go to /#review">

2. before: scroll to “Review the spec and the screens. That's…”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Review the spec and the screens. That's…”">

3. before: scroll to “Sample pull request”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “Sample pull request”">

4. before: scroll to “Review the spec and the screens. That's…”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “Review the spec and the screens. That's…”">

5. before: scroll to “Sample pull request”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “Sample pull request”">

6. before: scroll to “Review the spec and the screens. That's…”<br>
   <img src="step-06.png" width="320" alt="step 6: before: scroll to “Review the spec and the screens. That's…”">

7. before: scroll to “Sample pull request”<br>
   <img src="step-07.png" width="320" alt="step 7: before: scroll to “Sample pull request”">

8. before: scroll to “Review the spec and the screens. That's…”<br>
   <img src="step-08.png" width="320" alt="step 8: before: scroll to “Review the spec and the screens. That's…”">

**The screen it ended on**

<img src="final.png" width="480" alt="what a reviewer reads: the final screen">
