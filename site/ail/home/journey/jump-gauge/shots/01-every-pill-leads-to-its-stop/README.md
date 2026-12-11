# JumpGauge · every pill leads to its stop

✅ **Holds.** The navigation "Journey stops" holds the links "1 Idea", "2 Product", "3 Experience", "4 System", "5 Build", "6 Proof" and "7 Play", in that order. Their hrefs are "#stop-1" through "#stop-7" in the same order. All seven pills are visible on screen.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: every pill leads to its stop
Given the page is open
Then the navigation named "Journey stops" has the links "1 Idea", "2 Product", "3 Experience", "4 System", "5 Build", "6 Proof" and "7 Play"
And they lead to "#stop-1" to "#stop-7", in order
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: scroll to “Journey stops”

<img src="final.png" width="512" alt="every pill leads to its stop: the final screen">
