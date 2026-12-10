# Journey · seven stops in order

✅ **Holds.** The journey section (opened by the #journey link, headed "Follow one sentence all the way down") holds a list of seven stops. Each has a level 3 heading, in order: "It starts with what the product owner wants.", the Product, Experience, System, Build and Proof headings, then "The result: try to beat it." The map links #stop-1 to #stop-7 each scrolled to the matching stop, so the stops have the ids stop-1 to stop-7 in order. On this screen #stop-6 shows the Proof stop.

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

**Steps** (19)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Follow one sentence all the way down”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Follow one sentence all the way down”">

2. before: scroll to “The result: try to beat it.”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “The result: try to beat it.”">

3. before: click “1 Idea”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “1 Idea”">

4. before: click “7 Play”<br>
   <img src="step-04.png" width="320" alt="step 4: before: click “7 Play”">

5. before: wait 1.5 s<br>
   <img src="step-05.png" width="320" alt="step 5: before: wait 1.5 s">

6. before: click “2 Product”<br>
   <img src="step-06.png" width="320" alt="step 6: before: click “2 Product”">

7. 👁 watched, 0.5 s after click “2 Product”<br>
   <img src="step-07.png" width="320" alt="step 7: 👁 watched, 0.5 s after click “2 Product”">

8. 👁 watched, 1 s after click “2 Product”<br>
   <img src="step-08.png" width="320" alt="step 8: 👁 watched, 1 s after click “2 Product”">

9. 👁 watched, click “3 Experience”<br>
   <img src="step-09.png" width="320" alt="step 9: 👁 watched, click “3 Experience”">

10. before: wait 1.5 s<br>
   <img src="step-10.png" width="320" alt="step 10: before: wait 1.5 s">

11. before: click “4 System”<br>
   <img src="step-11.png" width="320" alt="step 11: before: click “4 System”">

12. before: wait 1.5 s<br>
   <img src="step-12.png" width="320" alt="step 12: before: wait 1.5 s">

13. before: click “5 Build”<br>
   <img src="step-13.png" width="320" alt="step 13: before: click “5 Build”">

14. 👁 watched, 0.5 s after click “5 Build”<br>
   <img src="step-14.png" width="320" alt="step 14: 👁 watched, 0.5 s after click “5 Build”">

15. 👁 watched, 1 s after click “5 Build”<br>
   <img src="step-15.png" width="320" alt="step 15: 👁 watched, 1 s after click “5 Build”">

16. 👁 watched, click “6 Proof”<br>
   <img src="step-16.png" width="320" alt="step 16: 👁 watched, click “6 Proof”">

17. 👁 watched, 0.5 s after click “6 Proof”<br>
   <img src="step-17.png" width="320" alt="step 17: 👁 watched, 0.5 s after click “6 Proof”">

18. 👁 watched, 1 s after click “6 Proof”<br>
   <img src="step-18.png" width="320" alt="step 18: 👁 watched, 1 s after click “6 Proof”">

19. 👁 watched, 1.5 s after click “6 Proof”<br>
   <img src="step-19.png" width="320" alt="step 19: 👁 watched, 1.5 s after click “6 Proof”">

**The screen it ended on**

<img src="final.png" width="480" alt="seven stops in order: the final screen">
