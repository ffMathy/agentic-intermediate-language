# CopyCommand · copying

✅ **Holds.** it held when it was last performed

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: copying
Given the command "ail build" and a working clipboard
When the visitor presses the button named "Copy ail build"
Then the clipboard holds "ail build"
And the button reads "Copied"
When 1500 ms pass
Then the button reads "Copy" again
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Copy ail build”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Copy ail build”">

2. before: time passes<br>
   <img src="step-02.png" width="320" alt="step 2: before: time passes">

**The screen it ended on**

<img src="final.png" width="480" alt="copying: the final screen">
