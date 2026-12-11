# ChooseOpponent · switching to the computer

✅ **Holds.** After choosing "Computer" in the "Opponent" radiogroup (which began on Friend), the part reported "Asked for: computer", so the computer was asked for as the new opponent.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: switching to the computer
Given the opponent is a friend
When the player chooses "Computer"
Then the computer is asked for as the new opponent
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: click “Computer”

<img src="final.png" width="512" alt="switching to the computer: the final screen">
