# SpecTree · screenshots beside their spec

✅ **Holds.** The "Spec files" nav reads, in order: app/, app.ail.md, app/shots/, ▣ 01-a.png, app/play/, play.ail.md, board/, board.ail.md, board/board-view/, board-view.ail.md, board/board-view/shots/, ▣ 01-b.png. That is the stated order, with each shots folder before the other subfolders. The button "board/board.ail.md" is aria-pressed and drawn with the highlighted background and accent left border.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: screenshots beside their spec
Given the files "app/app.ail.md", "app/play/play.ail.md", "board/board.ail.md" and "board/board-view/board-view.ail.md", the shots "app/shots/01-a.png" and "board/board-view/shots/01-b.png", and the picked path "board/board.ail.md"
Then the list reads, in order: the folder "app/", "app.ail.md", the folder "app/shots/", "01-a.png", the folder "app/play/", "play.ail.md", the folder "board/", "board.ail.md", the folder "board/board-view/", "board-view.ail.md", the folder "board/board-view/shots/", "01-b.png"
And "board/board.ail.md" is shown as picked
```

**Test data**

- none: the scenario starts from the app as it opens

**Steps** (0)

The agent took no action: it judged the screen the app opened on.

**The screen it ended on**

<img src="final.png" width="480" alt="screenshots beside their spec: the final screen">
