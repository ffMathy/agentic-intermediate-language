# AdoptSection · adopting is explained

✅ **Holds.** Following the "Adopt an app" link to #adopt lands on the section whose level 2 heading is "Already have an app? Adopt it.". Its h3 steps read "Why, from people and tickets", "What, from the running app", "How, from the code", then "Proof, on the old app", in that order. Its command cards show "/ail:adopt" and "ail adopt".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: adopting is explained
Given the page is open
Then the section with the id "adopt" has the level 2 heading "Already have an app? Adopt it."
And it has the level 3 headings "Why, from people and tickets", "What, from the running app", "How, from the code" and "Proof, on the old app", in that order
And it shows the commands "/ail:adopt" and "ail adopt"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (5)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Already have an app? Adopt it.”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Already have an app? Adopt it.”">

2. before: scroll to “In a terminal”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “In a terminal”">

3. before: scroll to “Why, from people and tickets”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “Why, from people and tickets”">

4. before: click “Adopt an app”<br>
   <img src="step-04.png" width="320" alt="step 4: before: click “Adopt an app”">

5. before: scroll to “Already have an app? Adopt it.”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “Already have an app? Adopt it.”">

**The screen it ended on**

<img src="final.png" width="480" alt="adopting is explained: the final screen">
