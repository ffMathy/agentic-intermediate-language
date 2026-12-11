# Journey · the thread is explained

✅ **Holds.** In the journey section, the legend under the introduction shows a yellow swatch with the text "the thread we are following", as the scenario requires.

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: scroll to “Follow one sentence all the way down”

<img src="final.png" width="512" alt="the thread is explained: the final screen">
