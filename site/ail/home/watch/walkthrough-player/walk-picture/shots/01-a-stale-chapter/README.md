# WalkPicture · a stale chapter

✅ **Holds.** An image is shown named "Tic-Tac-Toe spec · 16 nodes: TicTacToe: up to date; App: out of date; PlayAGame: up to date; …; ComputerPlayer: up to date". Its name lists all 16 nodes in the spec's NODES order (the tree on top, then UiKit, BoardKit and Engine). The App and WatchADemo boxes read "stale" with amber outlines, and the Rules box reads "✓ fresh".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: a stale chapter
Given the build walkthrough at its second chapter
Then the image named "Tic-Tac-Toe spec · 16 nodes: TicTacToe: up to date; App: out of date; …" is shown, its name listing all 16 nodes in drawing order
And the boxes of "WatchADemo" and "App" read "stale", and the box of "Rules" reads "✓ fresh"
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="512" alt="a stale chapter: the final screen">
