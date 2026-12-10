# AdoptSection · adopting is explained

✅ **Holds.** The "Adopt an app" link (#adopt) leads to the section with the h2 "Already have an app? Adopt it.". Its h3 step titles appear in order: "Why, from people and tickets", "What, from the running app", "How, from the code", "Proof, on the old app". Its two command cards show "/ail:adopt" (In Claude Code, Cursor or Copilot) and "ail adopt" (In a terminal).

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

1. before: click “Adopt an app”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Adopt an app”">

2. before: scroll to “Already have an app? Adopt it.”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Already have an app? Adopt it.”">

3. before: scroll to “Proof, on the old app”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “Proof, on the old app”">

4. before: scroll to “/ail:adopt”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “/ail:adopt”">

**The screen it ended on**

<img src="final.png" width="480" alt="adopting is explained: the final screen">
