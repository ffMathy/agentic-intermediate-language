# WalkTerminal · nothing printed

✅ **Holds.** With no lines given, the region "Terminal output" shows "Nothing is printed in this chapter." in italic muted text under the header "terminal · examples/tictactoe".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: nothing printed
Given no lines
Then "Nothing is printed in this chapter." is shown
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="nothing printed: the final screen">
