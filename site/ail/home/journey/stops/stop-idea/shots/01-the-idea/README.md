# StopIdea · the idea

✅ **Holds.** The first stop (the target of the "1 Idea" link, #stop-1) is an article with the level 3 heading "It starts with what the product owner wants." Its region "What the product owner asked for" shows eight lines: the game's two lines ("Tic-Tac-Toe: a quick, familiar game…" and "alone or with a friend on the same device."), then requirements 1 to 6 in order. "4. The computer never loses." is the only line in a mark element, shown with the yellow highlight.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the idea
Given the page is open
Then the article "stop-1" has the level 3 heading "It starts with what the product owner wants."
And the region named "What the product owner asked for" shows its eight lines: the game, then all six requirements, with "4. The computer never loses." highlighted
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “It starts with what the product owner w…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “It starts with what the product owner w…”">

2. before: scroll to “What the product owner asked for”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “What the product owner asked for”">

**The screen it ended on**

<img src="final.png" width="480" alt="the idea: the final screen">
