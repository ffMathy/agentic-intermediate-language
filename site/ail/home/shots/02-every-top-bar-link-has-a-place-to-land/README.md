# HomePage · every top bar link has a place to land

✅ **Holds.** Going to each anchor in turn (#tree, #journey, #watch, #readers, #loop, #review, #adopt, #specs, #start) scrolled the page to its own section: 'A tree of tasks', the journey, the watch section, 'One spec, three readers', 'How a spec becomes code', the review section, 'Already have an app? Adopt it.', 'Browse the specs', and now 'Start in two minutes' at the top. So the page has an element with each of the nine ids.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: every top bar link has a place to land
Given the page is open
Then the page has elements with the ids "tree", "journey", "watch", "readers", "loop", "review", "adopt", "specs" and "start"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (14)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: go to /#tree<br>
   <img src="step-01.png" width="320" alt="step 1: before: go to /#tree">

2. before: go to /#journey<br>
   <img src="step-02.png" width="320" alt="step 2: before: go to /#journey">

3. before: go to /#watch<br>
   <img src="step-03.png" width="320" alt="step 3: before: go to /#watch">

4. before: wait 1 s<br>
   <img src="step-04.png" width="320" alt="step 4: before: wait 1 s">

5. before: go to /#readers<br>
   <img src="step-05.png" width="320" alt="step 5: before: go to /#readers">

6. before: wait 1 s<br>
   <img src="step-06.png" width="320" alt="step 6: before: wait 1 s">

7. before: go to /#loop<br>
   <img src="step-07.png" width="320" alt="step 7: before: go to /#loop">

8. before: go to /#review<br>
   <img src="step-08.png" width="320" alt="step 8: before: go to /#review">

9. before: go to /#adopt<br>
   <img src="step-09.png" width="320" alt="step 9: before: go to /#adopt">

10. before: wait 1 s<br>
   <img src="step-10.png" width="320" alt="step 10: before: wait 1 s">

11. before: go to /#specs<br>
   <img src="step-11.png" width="320" alt="step 11: before: go to /#specs">

12. before: wait 1 s<br>
   <img src="step-12.png" width="320" alt="step 12: before: wait 1 s">

13. before: go to /#start<br>
   <img src="step-13.png" width="320" alt="step 13: before: go to /#start">

14. before: wait 1 s<br>
   <img src="step-14.png" width="320" alt="step 14: before: wait 1 s">

**The screen it ended on**

<img src="final.png" width="480" alt="every top bar link has a place to land: the final screen">
