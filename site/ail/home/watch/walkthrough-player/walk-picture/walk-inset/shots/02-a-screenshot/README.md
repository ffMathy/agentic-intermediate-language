# WalkInset · a screenshot

✅ **Holds.** The image named "Screenshot of the app at the end of the check “winning”" is shown: the tic-tac-toe board with X winning across the top row. The caption above it reads "Your app today · localhost:3000" followed by the green "MATCHES" pill.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a screenshot
Given a screenshot of the node "PlayAGame" at the end of the check "winning", labelled "Your app today · localhost:3000", with the verdict "MATCHES"
Then the image named "Screenshot of the app at the end of the check “winning”" is shown
And "Your app today · localhost:3000" and "MATCHES" are shown above it
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="a screenshot: the final screen">
