# TreeFigure · the picture

✅ **Holds.** The image named "The Tic-Tac-Toe spec as a tree: every node, with the path from TicTacToe through Engine down to ComputerPlayer highlighted" is visible in the tree section. It shows TicTacToe, App, PlayAGame, NewGameButton, ChooseOpponent, WatchADemo, BoardKit, BoardView, StatusLine, Engine, GameState, Rules, GameReducer, ComputerPlayer, UiKit, Stack, Text, Button and Segmented.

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

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “The Tic-Tac-Toe spec as a tree: every n…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “The Tic-Tac-Toe spec as a tree: every n…”">

**The screen it ended on**

<img src="final.png" width="480" alt="the picture: the final screen">
