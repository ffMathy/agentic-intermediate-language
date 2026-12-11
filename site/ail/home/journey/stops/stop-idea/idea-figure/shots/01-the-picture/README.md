# IdeaFigure · the picture

✅ **Holds.** The Idea stop (stop 1) is on screen. Inside it the accessibility tree has an img named "A product owner says: Tic-Tac-Toe. The computer never loses.", and it is visible as the speech-bubble figure saying "Tic-Tac-Toe." / "The computer never loses." above "product owner".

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: scroll to “A product owner says: Tic-Tac-Toe. The …”

<img src="final.png" width="512" alt="the picture: the final screen">
