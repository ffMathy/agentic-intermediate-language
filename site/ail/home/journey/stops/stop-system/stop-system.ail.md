# Stop 4: system level

More nodes, each in a folder of its own: [`SystemFigure`](system-figure/system-figure.ail.md).

```ail
node StopSystem : view   level: 2-experience
  why   Show the system level, where the promise is finally made true: an algorithm, an invariant and a stated way to prove it.   <- Journey
  what
    the fourth stop, in the system color
    Scenario: the system level
      Given the page is open
      Then the article "stop-4" has the level 3 heading "System level: the promise becomes an algorithm and a proof."
      And the region named "System-level spec excerpt" shows its fifteen lines, with "never loses" and the invariant highlighted
  look
    stop     JourneyStop with number 4, color color.level.system, figure SystemFigure, browse "#spec/tictactoe/engine/computer-player/computer-player.ail.md"
  copy
    system.depth     "depth 3"
    system.chip      "SYSTEM"
    system.reader    "engineers"
    system.headline  "System level: the promise becomes an algorithm and a proof."
    system.body      "This is where “never loses” is made true. Prose gives way to types, examples and decisions: the node fixes the algorithm, the exact scoring, the tie-break and an invariant, and says how the promise will be checked. Rejected alternatives stay in the spec, so nobody argues them again."
    system.label     "System-level spec excerpt"
    system.file      "examples/tictactoe/ail/engine/computer-player/computer-player.ail.md"
    system.line.1    "node ComputerPlayer : fn   level: 3-system   @ai"
    system.line.2    "  why   Make "the computer never loses" true and provable, while still answering instantly.   <- Engine"
    system.line.3    "  what"
    system.line.4    "    choose(board: Board, me: Mark = "O") -> number    — precondition: the game on board is still playing"
    system.line.5    "    scoring, from me's point of view, where d counts the moves from board to the end of the game, this one included:"
    system.line.6    "      me wins → 10 − d;  me loses → d − 10;  draw → 0"
    system.line.7    "    tie-break: among equally scored moves, the lowest index"
    system.line.8    "    invariant: whatever the other player does, no game against choose ends in a win for the other player"
    system.line.9    "  how"
    system.line.10   "    decide full minimax over the remaining game tree, memoized by board"
    system.line.11   "      because there are at most 5,478 legal positions; exact search takes well under a millisecond and makes "never loses" provable"
    system.line.12   "      rejected hand-written heuristics (centre, corners, block, fork) because they are hard to prove correct and easy to get subtly wrong"
    system.line.13   "  verify"
    system.line.14   "    never loses: from the empty board, play every possible sequence of X moves against choose as O"
    system.line.15   "                 and assert that no game ends in a win for X"
    system.mark.1    "never loses"
    system.mark.2    "no game against choose ends in a win for the other player"
    system.turns     "A minimax search in TypeScript, and a check that plays every possible game against it."
  binds
    stop     JourneyStop with depth system.depth, chip system.chip, reader system.reader, headline system.headline, explanation system.body, lines system.line.1 to system.line.15, label system.label, file system.file, highlight [system.mark.1, system.mark.2], turnsInto system.turns
  uses      JourneyStop, SystemFigure
  children  SystemFigure
```
