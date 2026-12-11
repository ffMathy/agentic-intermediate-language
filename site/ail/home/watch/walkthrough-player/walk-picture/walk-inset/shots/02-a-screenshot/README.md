# WalkInset · a screenshot

✅ **Holds.** The figure shows the image "Screenshot of the app at the end of the check “winning”" (a tic-tac-toe board where X wins). Its caption above the image reads "Your app today · localhost:3000" followed by the green "MATCHES" pill.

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

<img src="final.png" width="512" alt="a screenshot: the final screen">
