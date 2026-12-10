# SpecEditor · readable before the editor loads

❌ **Does not hold.** After waiting over 4.5 s, the region "Source of a.ail.md" is on the page, but it shows only an empty dark panel. Its tree holds just a code element with an empty textbox, and no text is visible on screen. Clicking the editor timed out. The scenario says the region contains "node A : fn   level: 3-system", and the spec says the text is always readable through the plain code block fallback, but neither the editor nor the fallback shows it.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: readable before the editor loads
Given the text "node A : fn   level: 3-system" and the label "Source of a.ail.md"
Then the region named "Source of a.ail.md" contains "node A : fn   level: 3-system"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Source of a.ail.md”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Source of a.ail.md”">

**The screen it ended on**

<img src="final.png" width="480" alt="readable before the editor loads: the final screen">
