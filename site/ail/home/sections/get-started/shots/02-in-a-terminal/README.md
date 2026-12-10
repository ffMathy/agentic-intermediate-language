# GetStarted · in a terminal

✅ **Holds.** The "In a terminal" card in the Get started section holds everything the scenario names, in order. It shows "bun add -g github:ffMathy/agentic-intermediate-language". Below that is a table with "ail build", "ail show [what]" and "ail adopt", in that order, each with its description. After the table it says "That's the whole tool: three commands." and "Run these inside a project, meaning any folder with an ail.config.json. To try the tic-tac-toe demo from this page:". Then come "git clone https://github.com/ffMathy/agentic-intermediate-language", "cd agentic-intermediate-language &amp;&amp; bun install &amp;&amp; bun link", "cd examples/tictactoe &amp;&amp; bun install &amp;&amp; ail build" and "ail show" in that order. This final screen shows the last three of those, each with its own Copy button.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: in a terminal
Given the page is open
Then the card "In a terminal" shows the command "bun add -g github:ffMathy/agentic-intermediate-language"
And a table lists "ail build", "ail show [what]" and "ail adopt", in that order, each with what it does
And after the table it says the commands run inside a folder with an ail.config.json
And it shows the commands "git clone https://github.com/ffMathy/agentic-intermediate-language", "cd agentic-intermediate-language && bun install && bun link", "cd examples/tictactoe && bun install && ail build" and "ail show", in that order
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (10)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “In a terminal”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “In a terminal”">

2. before: scroll to “Start in two minutes”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Start in two minutes”">

3. before: scroll to “Needs Bun 1.2 or later.”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “Needs Bun 1.2 or later.”">

4. before: scroll to “That's the whole tool: three commands.”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “That's the whole tool: three commands.”">

5. before: scroll to “Copy”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “Copy”">

6. before: scroll to “Read the Tic-Tac-Toe spec”<br>
   <img src="step-06.png" width="320" alt="step 6: before: scroll to “Read the Tic-Tac-Toe spec”">

7. before: scroll to “ail show”<br>
   <img src="step-07.png" width="320" alt="step 7: before: scroll to “ail show”">

8. before: go to /#start<br>
   <img src="step-08.png" width="320" alt="step 8: before: go to /#start">

9. before: scroll to “In a terminal”<br>
   <img src="step-09.png" width="320" alt="step 9: before: scroll to “In a terminal”">

10. before: press PageDown on “That's the whole tool: three commands.”<br>
   <img src="step-10.png" width="320" alt="step 10: before: press PageDown on “That's the whole tool: three commands.”">

**The screen it ended on**

<img src="final.png" width="480" alt="in a terminal: the final screen">
