# IdeaFigure · the picture

✅ **Holds.** The Idea stop is on screen. Its picture is an img named "A product owner says: Tic-Tac-Toe. The computer never loses.", showing a speech bubble with "Tic-Tac-Toe." and "The computer never loses.", where "never loses." is highlighted, over a person labelled "product owner".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the picture
Given the stop is shown
Then an image named "A product owner says: Tic-Tac-Toe. The computer never loses." is shown
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “A product owner says: Tic-Tac-Toe. The …”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “A product owner says: Tic-Tac-Toe. The …”">

**The screen it ended on**

<img src="final.png" width="480" alt="the picture: the final screen">
