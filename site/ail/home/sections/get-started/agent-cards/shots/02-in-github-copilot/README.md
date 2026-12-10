# AgentCards · in GitHub Copilot

✅ **Holds.** The card "In GitHub Copilot" shows "copilot plugin marketplace add ffMathy/agentic-intermediate-language" and then "copilot plugin install ail@agentic-intermediate-language", each with its own Copy button. Its text reads "That's the Copilot CLI. In VS Code, add the same repository under chat.plugins.marketplaces and install ail from Agent Customizations." That says VS Code installs it from the same marketplace.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: in GitHub Copilot
Given the page is open
Then the card "In GitHub Copilot" shows the commands "copilot plugin marketplace add ffMathy/agentic-intermediate-language" and "copilot plugin install ail@agentic-intermediate-language", in that order
And it says VS Code installs it from the same marketplace
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “In GitHub Copilot”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “In GitHub Copilot”">

**The screen it ended on**

<img src="final.png" width="480" alt="in GitHub Copilot: the final screen">
