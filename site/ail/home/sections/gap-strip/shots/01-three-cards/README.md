# GapStrip · three cards

✅ **Holds.** The page shows the eyebrow "THE PROBLEM" directly above the level 2 heading "Between a prompt and the code, there is nothing to review." The section's level 3 headings read "A prompt is too vague", "Code is too detailed" and "AIL is the layer in between", in that order, in both the screenshot and the accessibility tree.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: three cards
Given the page is open
Then the section shows the text "THE PROBLEM" above the level 2 heading "Between a prompt and the code, there is nothing to review."
And the level 3 headings in this section read "A prompt is too vague", "Code is too detailed" and "AIL is the layer in between", in that order
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Between a prompt and the code, there is…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Between a prompt and the code, there is…”">

**The screen it ended on**

<img src="final.png" width="480" alt="three cards: the final screen">
