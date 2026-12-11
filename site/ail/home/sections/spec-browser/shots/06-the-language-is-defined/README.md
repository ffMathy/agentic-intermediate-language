# SpecBrowser · the language is defined

✅ **Holds.** In the specs section, reached through the "Browse the specs" link, the line under the browser has the link "the language definition". Clicking it opened https://github.com/ffMathy/agentic-intermediate-language/blob/main/docs/language.md. That page shows the heading "The AIL language" and begins "This is the definition of AIL: what a spec file may contain, what each part means…".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the language is defined
Given the page is open
Then the section with the id "specs" has a link "the language definition" that leads to the language definition
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (3)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: click “Browse the specs”<br>
   <img src="step-02.png" width="512" alt="step 2: after: click “Browse the specs”">

3. after: scroll to “the language definition”<br>
   <img src="step-03.png" width="512" alt="step 3: after: scroll to “the language definition”">

**The screen it ended on**, after: click “the language definition”

<img src="final.png" width="512" alt="the language is defined: the final screen">
