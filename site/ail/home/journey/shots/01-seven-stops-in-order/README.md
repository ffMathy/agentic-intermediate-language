# Journey · seven stops in order

✅ **Holds.** The journey section (the "#journey" link lands on it) holds a list of seven stops. Each has a level 3 heading, in order: from "It starts with what the product owner wants." (Idea) through Product, Experience, System, Build and Proof to "The result: try to beat it." (Result). Going to #stop-1 through #stop-7 in turn brought each stop to the top in that same order, from Idea to Result, so the stops have the ids stop-1 to stop-7 in order.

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

**Steps** (10)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “The journey”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “The journey”">

2. before: scroll to “The result: try to beat it.”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “The result: try to beat it.”">

3. before: go to /#stop-1<br>
   <img src="step-03.png" width="320" alt="step 3: before: go to /#stop-1">

4. before: wait 1 s<br>
   <img src="step-04.png" width="320" alt="step 4: before: wait 1 s">

5. before: go to /#stop-2<br>
   <img src="step-05.png" width="320" alt="step 5: before: go to /#stop-2">

6. before: go to /#stop-3<br>
   <img src="step-06.png" width="320" alt="step 6: before: go to /#stop-3">

7. before: go to /#stop-4<br>
   <img src="step-07.png" width="320" alt="step 7: before: go to /#stop-4">

8. before: go to /#stop-5<br>
   <img src="step-08.png" width="320" alt="step 8: before: go to /#stop-5">

9. before: go to /#stop-6<br>
   <img src="step-09.png" width="320" alt="step 9: before: go to /#stop-6">

10. before: go to /#stop-7<br>
   <img src="step-10.png" width="320" alt="step 10: before: go to /#stop-7">

**The screen it ended on**

<img src="final.png" width="480" alt="seven stops in order: the final screen">
