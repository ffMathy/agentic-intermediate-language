# JumpGauge · every pill leads to its stop

✅ **Holds.** The navigation "Journey stops" holds seven links in order: "1 Idea", "2 Product", "3 Experience", "4 System", "5 Build", "6 Proof" and "7 Play". They point to "#stop-1" through "#stop-7" in that order. The screen shows the seven pills under the journey introduction.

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

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Journey stops”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Journey stops”">

**The screen it ended on**

<img src="final.png" width="480" alt="every pill leads to its stop: the final screen">
