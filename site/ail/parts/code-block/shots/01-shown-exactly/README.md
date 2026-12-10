# CodeBlock · shown exactly

✅ **Holds.** The region named "Sample" shows two lines, each on its own line. The first is "a  b": the wide gap between a and b keeps both spaces. The second is "  c": the c sits two characters in from the left edge, keeping its leading spaces. The accessibility tree collapses whitespace to "a b c", but the visible text keeps the spaces.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: shown exactly
Given the lines "a  b" and "  c" and the label "Sample"
Then the region named "Sample" shows exactly those two lines, each on its own line, with its spaces kept
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="shown exactly: the final screen">
