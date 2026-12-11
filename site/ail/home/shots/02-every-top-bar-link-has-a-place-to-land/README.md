# HomePage · every top bar link has a place to land

✅ **Holds.** Going to each anchor in turn moved the page to that section: #tree to the tree section, #journey to "Follow one sentence all the way down", then #watch, #readers, #loop, #review, #adopt ("Already have an app? Adopt it."), #specs ("Browse the specs") and #start ("Start in two minutes", shown now). So the page has elements with the ids tree, journey, watch, readers, loop, review, adopt, specs and start.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: every top bar link has a place to land
Given the page is open
Then the page has elements with the ids "tree", "journey", "watch", "readers", "loop", "review", "adopt", "specs" and "start"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (12)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: go to /#tree<br>
   <img src="step-02.png" width="512" alt="step 2: after: go to /#tree">

3. after: go to /#journey<br>
   <img src="step-03.png" width="512" alt="step 3: after: go to /#journey">

4. after: go to /#watch<br>
   <img src="step-04.png" width="512" alt="step 4: after: go to /#watch">

5. after: wait 1 s<br>
   <img src="step-05.png" width="512" alt="step 5: after: wait 1 s">

6. after: go to /#readers<br>
   <img src="step-06.png" width="512" alt="step 6: after: go to /#readers">

7. after: go to /#loop<br>
   <img src="step-07.png" width="512" alt="step 7: after: go to /#loop">

8. after: go to /#review<br>
   <img src="step-08.png" width="512" alt="step 8: after: go to /#review">

9. after: go to /#adopt<br>
   <img src="step-09.png" width="512" alt="step 9: after: go to /#adopt">

10. after: wait 1 s<br>
   <img src="step-10.png" width="512" alt="step 10: after: wait 1 s">

11. after: go to /#specs<br>
   <img src="step-11.png" width="512" alt="step 11: after: go to /#specs">

12. after: wait 1 s<br>
   <img src="step-12.png" width="512" alt="step 12: after: wait 1 s">

**The screen it ended on**, after: go to /#start

<img src="final.png" width="512" alt="every top bar link has a place to land: the final screen">
