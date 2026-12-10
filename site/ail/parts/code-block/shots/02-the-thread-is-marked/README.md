# CodeBlock · the thread is marked

✅ **Holds.** The region "Spec excerpt" shows "4. The computer never loses." and "5. New game" on separate lines. The accessibility tree has exactly one mark element, reading "never loses", and the screen shows it highlighted.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the thread is marked
Given the lines "4. The computer never loses." and "5. New game" and the highlight "never loses"
Then exactly one marked piece of text is shown, and it reads "never loses"
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="the thread is marked: the final screen">
