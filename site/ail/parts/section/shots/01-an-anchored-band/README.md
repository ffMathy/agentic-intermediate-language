# Section · an anchored band

✅ **Holds.** The accessibility tree shows a region element (region "Journey") whose content is "Hello", and the screen shows the band with "Hello". The tree does not expose element ids, so the id "journey" is supported only by the page loading at the #journey anchor with this region as its only one.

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: go to /parts/section/an-anchored-band#journey

<img src="final.png" width="512" alt="an anchored band: the final screen">
