# Engine

Shared game logic. The computer player grew big enough to get its own
folder: [`computer-player/`](computer-player/computer-player.ail.md).

More nodes, each in a folder of its own: [`GameState`](game-state/game-state.ail.md), [`GameReducer`](game-reducer/game-reducer.ail.md), [`Rules`](rules/rules.ail.md).

```ail
node Engine : library   level: system
  why   One rulebook for the whole game, so playing and watching always agree.   <- TicTacToe
  children  GameState, Rules, GameReducer, ComputerPlayer
```
