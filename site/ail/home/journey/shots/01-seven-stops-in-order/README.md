# Journey · seven stops in order

✅ **Holds.** The Journey section (reached by the "#journey" link, under "Follow one sentence all the way down") lists seven stops in an ordered list, each with a level 3 heading. They run from "It starts with what the product owner wants." through Product, Experience, System, Build and Proof to "The result: try to beat it.". Following the anchors #stop-1 to #stop-7 brought each stop to the top in turn: Idea, Product, Experience, System, Build, Proof, then the Result stop shown now. So the stops carry the ids stop-1 to stop-7 in order.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: seven stops in order
Given the page is open
Then the section with the id "journey" holds seven level 3 headings, from "It starts with what the product owner wants." to "The result: try to beat it."
And the stops have the ids "stop-1" to "stop-7", in order
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (14)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Follow one sentence all the way down”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Follow one sentence all the way down”">

2. before: scroll to “The result: try to beat it.”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “The result: try to beat it.”">

3. before: click “1 Idea”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “1 Idea”">

4. before: click “2 Product”<br>
   <img src="step-04.png" width="320" alt="step 4: before: click “2 Product”">

5. before: click “3 Experience”<br>
   <img src="step-05.png" width="320" alt="step 5: before: click “3 Experience”">

6. before: wait 1 s<br>
   <img src="step-06.png" width="320" alt="step 6: before: wait 1 s">

7. before: click “4 System”<br>
   <img src="step-07.png" width="320" alt="step 7: before: click “4 System”">

8. before: wait 1 s<br>
   <img src="step-08.png" width="320" alt="step 8: before: wait 1 s">

9. before: click “5 Build”<br>
   <img src="step-09.png" width="320" alt="step 9: before: click “5 Build”">

10. before: wait 1 s<br>
   <img src="step-10.png" width="320" alt="step 10: before: wait 1 s">

11. before: click “6 Proof”<br>
   <img src="step-11.png" width="320" alt="step 11: before: click “6 Proof”">

12. before: wait 1 s<br>
   <img src="step-12.png" width="320" alt="step 12: before: wait 1 s">

13. before: click “7 Play”<br>
   <img src="step-13.png" width="320" alt="step 13: before: click “7 Play”">

14. before: wait 1 s<br>
   <img src="step-14.png" width="320" alt="step 14: before: wait 1 s">

**The screen it ended on**

<img src="final.png" width="480" alt="seven stops in order: the final screen">
