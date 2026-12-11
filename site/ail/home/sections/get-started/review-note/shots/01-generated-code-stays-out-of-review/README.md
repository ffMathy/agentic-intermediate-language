# ReviewNote · generated code stays out of review

✅ **Holds.** The note headed "Review the spec, not the generated code" shows, below its comment line "# .gitattributes, at the root of the repository", the lines "src/gen/** linguist-generated=true", "ail.lock.json linguist-generated=true", "**/shots/** linguist-generated=true" and "**/shots/**/README.md -linguist-generated", in that order.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: generated code stays out of review
Given the note is shown
Then the region named "Review the spec, not the generated code" shows the lines "src/gen/** linguist-generated=true", "ail.lock.json linguist-generated=true", "**/shots/** linguist-generated=true" and "**/shots/**/README.md -linguist-generated", in that order
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Get started”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Get started”">

2. before: scroll to “Review the spec, not the generated code”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Review the spec, not the generated code”">

**The screen it ended on**

<img src="final.png" width="480" alt="generated code stays out of review: the final screen">
