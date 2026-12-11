# StopIdea · the idea

✅ **Holds.** The first journey article (the one the "1 Idea" link targets as #stop-1) has the level 3 heading "It starts with what the product owner wants.". Its region "What the product owner asked for" shows eight lines in order: "Tic-Tac-Toe: a quick, familiar game people can finish in under a minute,", "alone or with a friend on the same device.", then requirements 1 to 6. "4. The computer never loses." is a mark element, highlighted yellow on screen.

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “It starts with what the product owner w…”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “It starts with what the product owner w…”">

**The screen it ended on**, after: scroll to “What the product owner asked for”

<img src="final.png" width="512" alt="the idea: the final screen">
