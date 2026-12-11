# CodeBlock · shown exactly

✅ **Holds.** The region named "Sample" shows two lines, each on its own row. The first reads "a  b" with a wide two-space gap between a and b. The second reads "  c", indented by its two leading spaces, so c starts about two characters in, under the gap.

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
