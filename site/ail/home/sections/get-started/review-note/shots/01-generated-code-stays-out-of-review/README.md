# ReviewNote · generated code stays out of review

✅ **Holds.** The region headed "Review the spec, not the generated code" shows the code block lines "src/gen/** linguist-generated=true" and "ail.lock.json linguist-generated=true", after "# .gitattributes, at the root of the repository".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: generated code stays out of review
Given the note is shown
Then the region named "Review the spec, not the generated code" shows the lines "src/gen/** linguist-generated=true" and "ail.lock.json linguist-generated=true"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Review the spec, not the generated code”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Review the spec, not the generated code”">

**The screen it ended on**

<img src="final.png" width="480" alt="generated code stays out of review: the final screen">
