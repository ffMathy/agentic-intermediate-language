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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: click “Get started”<br>
   <img src="step-02.png" width="512" alt="step 2: after: click “Get started”">

**The screen it ended on**, after: scroll to “Review the spec, not the generated code”

<img src="final.png" width="512" alt="generated code stays out of review: the final screen">
