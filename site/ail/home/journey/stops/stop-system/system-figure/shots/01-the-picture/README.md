# SystemFigure · the picture

✅ **Holds.** At stop 4 (System), the accessibility tree has an img named "A tree of possible games: every ending is an O win or a draw, never an X win". Its text includes "O wins", "draw" and "X wins: never", and all three appear in the visible legend beside the tree.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the picture
Given the stop is shown
Then an image named "A tree of possible games: every ending is an O win or a draw, never an X win" is shown
And it contains the texts "O wins", "draw" and "X wins: never"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “A tree of possible games: every ending …”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “A tree of possible games: every ending …”">

**The screen it ended on**

<img src="final.png" width="480" alt="the picture: the final screen">
