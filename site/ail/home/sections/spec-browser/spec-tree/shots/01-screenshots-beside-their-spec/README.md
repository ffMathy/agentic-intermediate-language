# SpecTree · screenshots beside their spec

✅ **Holds.** In the 'Spec files' explorer for the Tic-Tac-Toe demo the Given's spec files appear in the order the scenario states. The folder 'app/' lists app.ail.md, then the folder 'app/shots/' with its .png entries marked ▣. The folder 'app/play/' then lists play.ail.md; the current screen shows it after the app/demo/shots entries. Next come the folder 'board/' with board.ail.md, the folder 'board/board-view/' with board-view.ail.md, and the folder 'board/board-view/shots/' with its .png entries. The app/demo/ folders in between are extra repository entries, placed by the sort rule, and the screenshots have the repository's own names rather than 01-a.png and 01-b.png. After clicking 'board/board.ail.md' it is shown as picked (highlighted in the list), and the editor shows its contents, '# Board kit'.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: screenshots beside their spec
Given the files "app/app.ail.md", "app/play/play.ail.md", "board/board.ail.md" and "board/board-view/board-view.ail.md", the shots "app/shots/01-a.png" and "board/board-view/shots/01-b.png", and the picked path "board/board.ail.md"
Then the list reads, in order: the folder "app/", "app.ail.md", the folder "app/shots/", "01-a.png", the folder "app/play/", "play.ail.md", the folder "board/", "board.ail.md", the folder "board/board-view/", "board-view.ail.md", the folder "board/board-view/shots/", "01-b.png"
And "board/board.ail.md" is shown as picked
```

**Test data**

- picked board/board.ail.md in the Tic-Tac-Toe demo's spec tree; the repository's real files and screenshots stand in for the Given's example paths

**Steps** (6)

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: click “Browse the specs”<br>
   <img src="step-01.png" width="320" alt="step 1: before: click “Browse the specs”">

2. before: wait 1.5 s<br>
   <img src="step-02.png" width="320" alt="step 2: before: wait 1.5 s">

3. before: click “board/board.ail.md”<br>
   <img src="step-03.png" width="320" alt="step 3: before: click “board/board.ail.md”">

4. before: scroll to “app/app.ail.md”<br>
   <img src="step-04.png" width="320" alt="step 4: before: scroll to “app/app.ail.md”">

5. before: scroll to “board/board.ail.md”<br>
   <img src="step-05.png" width="320" alt="step 5: before: scroll to “board/board.ail.md”">

6. before: scroll to “app/play/play.ail.md”<br>
   <img src="step-06.png" width="320" alt="step 6: before: scroll to “app/play/play.ail.md”">

**The screen it ended on**

<img src="final.png" width="480" alt="screenshots beside their spec: the final screen">
