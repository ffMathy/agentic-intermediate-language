# AdoptFigure · the picture

✅ **Holds.** The Adopt section shows the figure, which the earlier scroll found as the image named "An existing app is described by an AIL spec, which builds a new app; the same checks pass on both". On screen it contains the boxes "Your app today", "AIL spec" (the dark middle box) and "Your app, rebuilt", joined by "adopt" and "build" arrows, with "✓ the same checks pass on both" beneath.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the picture
Given the section is shown
Then an image named "An existing app is described by an AIL spec, which builds a new app; the same checks pass on both" is shown
And it contains the texts "Your app today", "AIL spec" and "Your app, rebuilt"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Adopt an app”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Adopt an app”">

2. before: scroll to “An existing app is described by an AIL …”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “An existing app is described by an AIL …”">

**The screen it ended on**

<img src="final.png" width="480" alt="the picture: the final screen">
