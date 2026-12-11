# TreeSection · the tree is explained

✅ **Holds.** Going to /#tree scrolls the page so that the 'RECURSIVE BY DESIGN' section sits at the top, so its id is "tree". Its level 2 heading reads "A tree of tasks, the same all the way down". After the tree figure come the level 3 headings "One shape at every level", "Built one node at a time" and "Checked node by node", in that order. The link "Read the paper (arXiv:2512.24601) ↗" has the href https://arxiv.org/abs/2512.24601.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the tree is explained
Given the page is open
Then the section with the id "tree" has the level 2 heading "A tree of tasks, the same all the way down"
And it has the level 3 headings "One shape at every level", "Built one node at a time" and "Checked node by node", in that order
And the link "Read the paper (arXiv:2512.24601) ↗" leads to "https://arxiv.org/abs/2512.24601"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (4)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: go to /#tree<br>
   <img src="step-01.png" width="320" alt="step 1: before: go to /#tree">

2. before: go to /#journey<br>
   <img src="step-02.png" width="320" alt="step 2: before: go to /#journey">

3. before: go to /#tree<br>
   <img src="step-03.png" width="320" alt="step 3: before: go to /#tree">

4. before: scroll to “A tree of tasks, the same all the way d…”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “A tree of tasks, the same all the way d…”">

**The screen it ended on**

<img src="final.png" width="480" alt="the tree is explained: the final screen">
