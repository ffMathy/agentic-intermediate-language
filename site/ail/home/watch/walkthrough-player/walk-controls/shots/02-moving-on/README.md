# WalkControls · moving on

✅ **Holds.** With the play button reading "Pause" and both Previous and Next enabled (a middle chapter), I pressed "Next chapter" once. The page reports one event, "Asked for: next chapter", with no repeat, so the controls asked for the next chapter once.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: moving on
Given the play button reads "Pause" on a middle chapter
When the visitor presses "Next chapter"
Then the controls ask for the next chapter, once
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: click “Next chapter”

<img src="final.png" width="512" alt="moving on: the final screen">
