# SpecBrowser · the language is defined

✅ **Holds.** Under the spec browser in the "specs" section there is a link "the language definition". Clicking it opened https://github.com/ffMathy/agentic-intermediate-language/blob/main/docs/language.md. That page is headed "The AIL language" and begins "This is the definition of AIL: what a spec file may contain, what each part means…".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the language is defined
Given the page is open
Then the section with the id "specs" has a link "the language definition" that leads to the language definition
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “the language definition”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “the language definition”">

2. before: click “the language definition”<br>
   <img src="step-02.png" width="320" alt="step 2: before: click “the language definition”">

**The screen it ended on**

<img src="final.png" width="480" alt="the language is defined: the final screen">
