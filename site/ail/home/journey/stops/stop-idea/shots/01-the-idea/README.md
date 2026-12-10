# StopIdea · the idea

✅ **Holds.** The first article in the journey list (the stop that "1 Idea" links to as #stop-1) has the level 3 heading "It starts with what the product owner wants.". Its region "What the product owner asked for" shows the two game lines, then requirements 1 to 6 in order. Only "4. The computer never loses." is in a mark element, so it is highlighted.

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

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “It starts with what the product owner w…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “It starts with what the product owner w…”">

**The screen it ended on**

<img src="final.png" width="480" alt="the idea: the final screen">
