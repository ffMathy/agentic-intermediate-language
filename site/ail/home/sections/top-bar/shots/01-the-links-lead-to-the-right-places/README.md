# TopBar · the links lead to the right places

✅ **Holds.** The banner has a navigation named "Sections" with links "The journey", "Watch it work", "Four readers", "How it builds", "Adopt an app", "Browse the specs", "Get started" and "GitHub ↗", in that order. Their hrefs are "#journey", "#watch", "#readers", "#loop", "#adopt", "#specs", "#start" and https://github.com/ffMathy/agentic-intermediate-language (the repository). The links are also visible in that order on screen.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the links lead to the right places
Given the page is open
Then the navigation named "Sections" has the links "The journey", "Watch it work", "Four readers", "How it builds", "Adopt an app", "Browse the specs", "Get started" and "GitHub ↗", in that order
And they lead to "#journey", "#watch", "#readers", "#loop", "#adopt", "#specs", "#start" and the repository
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="the links lead to the right places: the final screen">
