# AdoptFigure · the picture

✅ **Holds.** The Adopt section shows the image named "An existing app is described by an AIL spec, which builds a new app; the same checks pass on both" (my scroll to it by that name worked). Its three boxes read "Your app today", "AIL spec" and "Your app, rebuilt", joined by "adopt" and "build" arrows, with "✓ the same checks pass on both" below the row.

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

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: click “Adopt an app”<br>
   <img src="step-02.png" width="512" alt="step 2: after: click “Adopt an app”">

**The screen it ended on**, after: scroll to “An existing app is described by an AIL …”

<img src="final.png" width="512" alt="the picture: the final screen">
