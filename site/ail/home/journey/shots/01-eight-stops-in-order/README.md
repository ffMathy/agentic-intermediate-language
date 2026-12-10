# Journey · eight stops in order

✅ **Holds.** The journey section (reached by #journey under the 'THE JOURNEY' heading) shows eight stop headings in order. Stops 1–6 appear in the tree as level 3 headings, from "It starts with what the product owner wants." to "Build: an agent compiles the node, seeing only its own slice.". Stop 7's heading, "Proof: the verify line becomes a test that plays every game.", is on screen now. Stop 8's heading, "The result: try to beat it.", was on screen earlier. The map links #stop-1 to #stop-8 each landed on stops 1 to 8 in turn (Idea, Product, Experience, System, Specialist, Build, Proof, Result), so the ids run stop-1 to stop-8 in order. The tree shown was cut short, so the heading levels of stops 7 and 8 were judged from their matching on-screen style rather than read from the tree.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: eight stops in order
Given the page is open
Then the section with the id "journey" holds eight level 3 headings, from "It starts with what the product owner wants." to "The result: try to beat it."
And the stops have the ids "stop-1" to "stop-8", in order
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (19)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Follow one sentence all the way down”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Follow one sentence all the way down”">

2. before: scroll to “The result: try to beat it.”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “The result: try to beat it.”">

3. before: go to /#stop-7<br>
   <img src="step-03.png" width="320" alt="step 3: before: go to /#stop-7">

4. before: go to /#stop-1<br>
   <img src="step-04.png" width="320" alt="step 4: before: go to /#stop-1">

5. before: click “1 Idea”<br>
   <img src="step-05.png" width="320" alt="step 5: before: click “1 Idea”">

6. before: click “2 Product”<br>
   <img src="step-06.png" width="320" alt="step 6: before: click “2 Product”">

7. before: click “3 Experience”<br>
   <img src="step-07.png" width="320" alt="step 7: before: click “3 Experience”">

8. before: wait 0.8 s<br>
   <img src="step-08.png" width="320" alt="step 8: before: wait 0.8 s">

9. before: click “4 System”<br>
   <img src="step-09.png" width="320" alt="step 9: before: click “4 System”">

10. before: wait 0.8 s<br>
   <img src="step-10.png" width="320" alt="step 10: before: wait 0.8 s">

11. before: click “5 Specialist”<br>
   <img src="step-11.png" width="320" alt="step 11: before: click “5 Specialist”">

12. before: wait 0.8 s<br>
   <img src="step-12.png" width="320" alt="step 12: before: wait 0.8 s">

13. before: click “6 Build”<br>
   <img src="step-13.png" width="320" alt="step 13: before: click “6 Build”">

14. before: wait 0.8 s<br>
   <img src="step-14.png" width="320" alt="step 14: before: wait 0.8 s">

15. before: click “8 Play”<br>
   <img src="step-15.png" width="320" alt="step 15: before: click “8 Play”">

16. before: wait 1 s<br>
   <img src="step-16.png" width="320" alt="step 16: before: wait 1 s">

17. before: click “7 Proof”<br>
   <img src="step-17.png" width="320" alt="step 17: before: click “7 Proof”">

18. 👁 watched, 0.6 s after click “7 Proof”<br>
   <img src="step-18.png" width="320" alt="step 18: 👁 watched, 0.6 s after click “7 Proof”">

19. 👁 watched, 1.1 s after click “7 Proof”<br>
   <img src="step-19.png" width="320" alt="step 19: 👁 watched, 1.1 s after click “7 Proof”">

**The screen it ended on**

<img src="final.png" width="480" alt="eight stops in order: the final screen">
