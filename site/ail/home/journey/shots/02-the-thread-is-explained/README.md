# Journey · the thread is explained

✅ **Holds.** In the Journey section (heading "Follow one sentence all the way down"), the legend under the introduction shows a yellow swatch and reads "the thread we are following", as the scenario says.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the thread is explained
Given the page is open
Then the legend reads "the thread we are following"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Follow one sentence all the way down”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Follow one sentence all the way down”">

**The screen it ended on**

<img src="final.png" width="480" alt="the thread is explained: the final screen">
