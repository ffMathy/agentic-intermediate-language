# Section · an anchored band

✅ **Holds.** The part renders a region ("region 'Journey'") containing the text "Hello", on the page opened at #journey with the Given's id "journey". The accessibility tree doesn't expose ids, so the id itself isn't directly visible; it rests on the parts site's setup and the #journey anchor.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: an anchored band
Given the id "journey" and the child text "Hello"
Then a region element with the id "journey" contains "Hello"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: go to /parts/section/an-anchored-band#journey<br>
   <img src="step-01.png" width="320" alt="step 1: before: go to /parts/section/an-anchored-band#journey">

**The screen it ended on**

<img src="final.png" width="480" alt="an anchored band: the final screen">
