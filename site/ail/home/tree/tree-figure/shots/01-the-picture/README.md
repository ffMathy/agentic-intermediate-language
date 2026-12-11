# TreeFigure · the picture

✅ **Holds.** In the TreeSection (heading "A tree of tasks, the same all the way down") an img named "The Tic-Tac-Toe spec as a tree: every node, with the path from TicTacToe through Engine down to ComputerPlayer highlighted" is shown. Its contents are TicTacToe, App, BoardKit, Engine, UiKit, PlayAGame, NewGameButton, ChooseOpponent, WatchADemo, BoardView, StatusLine, GameState, Rules, GameReducer, ComputerPlayer, Stack, Text, Button and Segmented: all 19 texts the scenario names. The screenshot shows the drawn tree with the root and its four children.

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the picture
Given the section is shown
Then an image named "The Tic-Tac-Toe spec as a tree: every node, with the path from TicTacToe through Engine down to ComputerPlayer highlighted" is shown
And it contains the texts "TicTacToe", "App", "PlayAGame", "NewGameButton", "ChooseOpponent", "WatchADemo", "BoardKit", "BoardView", "StatusLine", "Engine", "GameState", "Rules", "GameReducer", "ComputerPlayer", "UiKit", "Stack", "Text", "Button" and "Segmented"
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (1)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

**The screen it ended on**, after: scroll to “A tree of tasks, the same all the way d…”

<img src="final.png" width="512" alt="the picture: the final screen">
