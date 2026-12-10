# WalkPicture · nodes with no spec yet

✅ **Holds.** With the 'ail adopt' tab on chapter 1 of 10 ("An old app, no spec"), the PlayAGame box read "the slice" and the App box showed only its name with no word (seen on an earlier screen). The legend under the tree, visible now, lists "no spec yet" with a dotted outline, next to "the slice being adopted", "spec written" and the other states.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: nodes with no spec yet
Given the adopt walkthrough at its first chapter
Then the box of "PlayAGame" reads "the slice", and the box of "App" shows no word
And the legend includes "no spec yet"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (4)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Watch it work”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Watch it work”">

2. before: scroll to “ail adopt”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “ail adopt”">

3. before: click “ail adopt”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “ail adopt”">

4. before: press PageDown<br>
   <img src="step-04.png" width="320" alt="step 4: before: press PageDown">

**The screen it ended on**

<img src="final.png" width="480" alt="nodes with no spec yet: the final screen">
