# JourneyStop · a stop with a file to browse

✅ **Holds.** Under the spec excerpt the stop shows a link reading "Open the whole file in the spec browser ↓", and its href is "#spec/tictactoe/ail-file.ail.md", as the scenario states.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a stop with a file to browse
Given a stop with the browse link "#spec/tictactoe/ail-file.ail.md"
Then a link reading "Open the whole file in the spec browser ↓" leads to "#spec/tictactoe/ail-file.ail.md"
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="a stop with a file to browse: the final screen">
