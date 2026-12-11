# Hero · the links go to the right places

✅ **Holds.** On the open page, the Hero's link "Follow the sentence ↓" points to "#journey", "Try to beat the computer ↓" points to "#stop-7", and "View on GitHub ↗" points to https://github.com/ffMathy/agentic-intermediate-language, the repository the spec binds.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the links go to the right places
Given the page is open
Then "Follow the sentence ↓" leads to "#journey"
And "Try to beat the computer ↓" leads to "#stop-7"
And "View on GitHub ↗" leads to the repository
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="512" alt="the links go to the right places: the final screen">
