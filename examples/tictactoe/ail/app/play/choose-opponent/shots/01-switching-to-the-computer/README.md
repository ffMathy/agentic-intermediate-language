# ChooseOpponent · switching to the computer

✅ **Holds.** Given Friend checked in the "Opponent" group; after clicking "Computer" the group shows radio "Computer" [checked] and "Friend" unchecked, with the Computer segment highlighted on screen, so the computer is now the requested opponent.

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

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Computer”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Computer”">

**The screen it ended on**

<img src="final.png" width="480" alt="switching to the computer: the final screen">
