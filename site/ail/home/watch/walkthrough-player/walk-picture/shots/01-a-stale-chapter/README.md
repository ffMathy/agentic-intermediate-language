# WalkPicture · a stale chapter

✅ **Holds.** The build walkthrough is at "Chapter 2 of 10", "What is out of date". The tree image was found by its full accessible name "Tic-Tac-Toe spec · 16 nodes: TicTacToe: up to date; App: out of date; …", which lists the 16 nodes in drawing order. In the picture, the boxes "App" and "WatchADemo" read "stale" with an amber outline, and the box "Rules" reads "✓ fresh".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a stale chapter
Given the build walkthrough at its second chapter
Then the image named "Tic-Tac-Toe spec · 16 nodes: TicTacToe: up to date; App: out of date; …" is shown, its name listing all 16 nodes in drawing order
And the boxes of "WatchADemo" and "App" read "stale", and the box of "Rules" reads "✓ fresh"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (8)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Watch it work”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Watch it work”">

2. before: scroll to “ail build”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “ail build”">

3. before: scroll to “ail build”<br>
   <img src="step-03.png" width="320" alt="step 3: before: scroll to “ail build”">

4. before: scroll to “Engine · library”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “Engine · library”">

5. before: press PageDown<br>
   <img src="step-05.png" width="320" alt="step 5: before: press PageDown">

6. before: click “Next”<br>
   <img src="step-06.png" width="320" alt="step 6: before: click “Next”">

7. before: scroll to “Engine · library”<br>
   <img src="step-07.png" width="320" alt="step 7: before: scroll to “Engine · library”">

8. before: hover over “Tic-Tac-Toe spec · 16 nodes: TicTacToe:…”<br>
   <img src="step-08.png" width="320" alt="step 8: before: hover over “Tic-Tac-Toe spec · 16 nodes: TicTacToe:…”">

**The screen it ended on**

<img src="final.png" width="480" alt="a stale chapter: the final screen">
