# ProductFigure · the picture

✅ **Holds.** In stop 2 (Product), an img named "Each of the six promises is joined to the node that keeps it; promise 4 goes to ComputerPlayer" is visible, and it contains the texts "4 never loses" and "ComputerPlayer" (row 4 is highlighted and joined by a dashed line to ComputerPlayer).

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the picture
Given the stop is shown
Then an image named "Each of the six promises is joined to the node that keeps it; promise 4 goes to ComputerPlayer" is shown
And it contains the texts "4 never loses" and "ComputerPlayer"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Each of the six promises is joined to t…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Each of the six promises is joined to t…”">

**The screen it ended on**

<img src="final.png" width="480" alt="the picture: the final screen">
