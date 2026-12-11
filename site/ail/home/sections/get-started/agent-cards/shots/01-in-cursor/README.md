# AgentCards · in Cursor

✅ **Holds.** The card "In Cursor" shows the command "git clone https://github.com/ffMathy/agentic-intermediate-language ~/.cursor/plugins/local/ail" (wrapped over three lines, with its own Copy button), followed by "Then run Developer: Reload Window. Teams can import the repository as a team marketplace instead. The same skill, commands and hooks as in Claude Code."

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: in Cursor
Given the page is open
Then the card "In Cursor" shows the command "git clone https://github.com/ffMathy/agentic-intermediate-language ~/.cursor/plugins/local/ail"
And it says to reload the window afterwards, and that teams can import the repository as a team marketplace instead
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: click “Get started”<br>
   <img src="step-02.png" width="512" alt="step 2: after: click “Get started”">

**The screen it ended on**, after: scroll to “In Cursor”

<img src="final.png" width="512" alt="in Cursor: the final screen">
