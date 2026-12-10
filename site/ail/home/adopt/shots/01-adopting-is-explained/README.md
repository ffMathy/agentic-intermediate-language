# AdoptSection · adopting is explained

✅ **Holds.** Going to /#adopt lands inside the section headed by the level 2 heading "Already have an app? Adopt it."; the nav link "Adopt an app" also points to #adopt. Its level 3 step headings read, in order, "Why, from people and tickets", "What, from the running app", "How, from the code" and "Proof, on the old app". The command cards "In Claude Code, Cursor or Copilot" and "In a terminal" show the commands "/ail:adopt" and "ail adopt".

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

**Steps** (4)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Already have an app? Adopt it.”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Already have an app? Adopt it.”">

2. before: scroll to “Proof, on the old app”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Proof, on the old app”">

3. before: scroll to “Starts the app as ail.config.json says,…”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “Starts the app as ail.config.json says,…”">

4. before: go to /#adopt<br>
   <img src="step-04.png" width="320" alt="step 4: before: go to /#adopt">

**The screen it ended on**

<img src="final.png" width="480" alt="adopting is explained: the final screen">
