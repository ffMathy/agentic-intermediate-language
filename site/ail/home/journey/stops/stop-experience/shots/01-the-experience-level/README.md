# StopExperience · the experience level

✅ **Holds.** The third stop's article has the level 3 heading "Experience level: what the player sees, as scenarios anyone can test." The "3 Experience" link in the journey map points to #stop-3, which is where I took the id from. The region "Experience-level spec excerpt" shows all eleven lines, from "node PlayAGame : flow   level: 2-experience" to "rejected a random pause because it makes behaviour unpredictable and tests slow". Only "the computer places an O" is marked and highlighted in yellow.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the experience level
Given the page is open
Then the article "stop-3" has the level 3 heading "Experience level: what the player sees, as scenarios anyone can test."
And the region named "Experience-level spec excerpt" shows its eleven lines, with "the computer places an O" highlighted
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Experience level: what the player sees,…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Experience level: what the player sees,…”">

2. before: scroll to “Experience-level spec excerpt”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Experience-level spec excerpt”">

**The screen it ended on**

<img src="final.png" width="480" alt="the experience level: the final screen">
