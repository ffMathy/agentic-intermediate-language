# GetStarted · in Claude Code

✅ **Holds.** The card "In Claude Code" shows "/plugin marketplace add ffMathy/agentic-intermediate-language" first, then "/plugin install ail@agentic-intermediate-language", each with its own Copy button. Both appear in that order under the subtitle "No API key. It runs on your Claude subscription."

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: in Claude Code
Given the page is open
Then the card "In Claude Code" shows the commands "/plugin marketplace add ffMathy/agentic-intermediate-language" and "/plugin install ail@agentic-intermediate-language", in that order
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “In Claude Code”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “In Claude Code”">

**The screen it ended on**

<img src="final.png" width="480" alt="in Claude Code: the final screen">
