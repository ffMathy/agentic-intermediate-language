# HomePage · one story, in order

✅ **Holds.** The level 1 heading reads "Write one sentence. Watch it become working software." Scrolling down the page, the level 2 headings appear in this order: "Between a prompt and the code, there is nothing to review.", "A tree of tasks, the same all the way down", "Follow one sentence all the way down", "Watch AIL build, and adopt", "One spec, three readers", "How a spec becomes code you can trust", "Review the spec and the screens. That's all.", "Already have an app? Adopt it.", "Browse the specs" and "Start in two minutes". At the end of the page the footer shows no further level 2 heading.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: one story, in order
Given the page is open
Then the level 1 heading reads "Write one sentence. Watch it become working software."
And the level 2 headings read "Between a prompt and the code, there is nothing to review.", "A tree of tasks, the same all the way down", "Follow one sentence all the way down", "Watch AIL build, and adopt", "One spec, three readers", "How a spec becomes code you can trust", "Review the spec and the screens. That's all.", "Already have an app? Adopt it.", "Browse the specs" and "Start in two minutes", in that order
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (8)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Watch AIL build, and adopt”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Watch AIL build, and adopt”">

2. before: scroll to “One spec, three readers”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “One spec, three readers”">

3. before: scroll to “How a spec becomes code you can trust”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “How a spec becomes code you can trust”">

4. before: scroll to “Review the spec and the screens. That's…”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “Review the spec and the screens. That's…”">

5. before: scroll to “Already have an app? Adopt it.”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “Already have an app? Adopt it.”">

6. before: scroll to “Browse the specs”<br>
   <img src="step-06.png" width="320" alt="step 6: before: scroll to “Browse the specs”">

7. before: scroll to “Start in two minutes”<br>
   <img src="step-07.png" width="320" alt="step 7: before: scroll to “Start in two minutes”">

8. before: press End<br>
   <img src="step-08.png" width="320" alt="step 8: before: press End">

**The screen it ended on**

<img src="final.png" width="480" alt="one story, in order: the final screen">
