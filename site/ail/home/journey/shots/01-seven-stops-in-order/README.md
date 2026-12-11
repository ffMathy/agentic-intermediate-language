# Journey · seven stops in order

✅ **Holds.** The journey section (#journey, "Follow one sentence all the way down") holds a list of seven articles. Each has a level 3 heading, in order: "It starts with what the product owner wants.", "Product level: …", "Experience level: …", "System level: …", "Build: …", "Proof: …", and "The result: try to beat it." The "Journey stops" map links to #stop-1 … #stop-7 in that same order. Following #stop-7 scrolled to the seventh stop, whose heading "The result: try to beat it." is on screen with its badge 7. The ids stop-1 to stop-6 are confirmed only by the map's links, which I did not follow.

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

**Steps** (4)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: click “The journey”<br>
   <img src="step-02.png" width="512" alt="step 2: after: click “The journey”">

3. after: scroll to “Follow one sentence all the way down”<br>
   <img src="step-03.png" width="512" alt="step 3: after: scroll to “Follow one sentence all the way down”">

4. after: click “7 Play”<br>
   <img src="step-04.png" width="512" alt="step 4: after: click “7 Play”">

**The screen it ended on**, after: scroll to “The result: try to beat it.”

<img src="final.png" width="512" alt="seven stops in order: the final screen">
