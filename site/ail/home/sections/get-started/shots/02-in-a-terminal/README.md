# GetStarted · in a terminal

✅ **Holds.** The "In a terminal" card meets every line of the scenario. It shows "bun add -g github:ffMathy/agentic-intermediate-language". Its table lists "ail build", "ail show [what]" and "ail adopt" in that order, each with its description and a Copy button. Under the table it says "Run these inside a project, meaning any folder with an ail.config.json. To try the tic-tac-toe demo from this page:". Then come "git clone https://github.com/ffMathy/agentic-intermediate-language", "cd agentic-intermediate-language &amp;&amp; bun install &amp;&amp; bun link", "cd examples/tictactoe &amp;&amp; bun install &amp;&amp; ail build" and "ail show", in that order, each with a Copy button.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: in a terminal
Given the page is open
Then the card "In a terminal" shows the command "bun add -g github:ffMathy/agentic-intermediate-language"
And a table lists "ail build", "ail show [what]" and "ail adopt", in that order, each with what it does and a button that copies it
And after the table it says the commands run inside a folder with an ail.config.json
And it shows the commands "git clone https://github.com/ffMathy/agentic-intermediate-language", "cd agentic-intermediate-language && bun install && bun link", "cd examples/tictactoe && bun install && ail build" and "ail show", in that order
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (8)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “In a terminal”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “In a terminal”">

3. after: click “Get started”<br>
   <img src="step-03.png" width="512" alt="step 3: after: click “Get started”">

4. after: scroll to “In a terminal”<br>
   <img src="step-04.png" width="512" alt="step 4: after: scroll to “In a terminal”">

5. after: scroll to “Start in two minutes”<br>
   <img src="step-05.png" width="512" alt="step 5: after: scroll to “Start in two minutes”">

6. after: scroll to “Needs Bun 1.2 or later.”<br>
   <img src="step-06.png" width="512" alt="step 6: after: scroll to “Needs Bun 1.2 or later.”">

7. after: scroll to “That's the whole tool: three commands.”<br>
   <img src="step-07.png" width="512" alt="step 7: after: scroll to “That's the whole tool: three commands.”">

8. after: scroll to “Read the Tic-Tac-Toe spec”<br>
   <img src="step-08.png" width="512" alt="step 8: after: scroll to “Read the Tic-Tac-Toe spec”">

**The screen it ended on**, after: scroll to “Run these inside a project, meaning any…”

<img src="final.png" width="512" alt="in a terminal: the final screen">
