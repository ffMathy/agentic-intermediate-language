# Adopt second half

```ail
node AdoptSecondHalf : data   level: 3-system
  why   The last five chapters of the adopt walkthrough: from the scenarios to the new stack.   <- AdoptWalkthrough
  what
    ADOPT_SECOND_HALF: list of Beat = [
        { id: "scenarios", seconds: 8, branch: false, title: "Scenarios, not test files",
          caption: "AIL writes no test code. Each scenario says only what a person sees and does, so an agent can perform it on any app that shows the same: the old one today, the rebuilt one tomorrow.",
          lines: [
            "    Scenario: X always starts",
            "      Given a new game",
            "      Then the status says \"X's turn\""],
          states: { "PlayAGame": "writing", "App": "written", "NewGameButton": "written", "StatusLine": "written", "BoardView": "written", "ChooseOpponent": "written", "GameReducer": "written", "Rules": "written", "GameState": "written" },
          inset: { kind: "card", label: "PlayAGame: 7 scenarios, no test file", lines: ["X always starts", "taking turns", "a taken square can't be picked", "winning", "draw", "new game", "the computer answers"] } },
        { id: "prove", seconds: 11, branch: false, title: "Prove it on the old app",
          caption: "ail_adopt starts the old app and its API, and an agent performs every scenario in it, screenshotting each step. Then everything stops. A scenario that fails means the spec is wrong, never the app.",
          lines: [
            "· starting the service api: npm run api",
            "· starting the app: npm start",
            "· seeding through the app: bun ./seed.ts",
            "· PlayAGame: an agent performs its scenarios in the app (http://localhost:3000)",
            "·   PlayAGame · winning: click “Row 1, column 3, empty” (done)",
            "· PlayAGame · winning: holds"],
          states: { "PlayAGame": "checking", "App": "written", "NewGameButton": "written", "StatusLine": "written", "BoardView": "written", "ChooseOpponent": "written", "GameReducer": "written", "Rules": "written", "GameState": "written" },
          inset: { kind: "card", label: "Performed on the old app", lines: ["the API, then the app, then the seed", "an agent sets up each Given through the app", "does the When, judges each Then", "a screenshot at every step", "everything stops, the app first"] } },
        { id: "judge", seconds: 12, branch: false, title: "A model checks the look",
          caption: "A model compares each node's screens with its look. Once every scenario holds, each node is recorded as built by the old app, and run.app becomes a copy of run.legacy, so every build performs the scenarios there.",
          lines: [
            "· PlayAGame: 7 screen(s) match its look",
            "✓ app      7 of 7 node(s) behave as their spec says, performed by an agent in the app (run.legacy)",
            "    ✓ recorded run.app in ail.config.json as a copy of run.legacy: the existing app is what ail build makes, so every build has an agent perform the scenarios in it",
            "    ✓ recorded 16 node(s) as built by the existing app in the lock file, so ail build only builds what changes from now on"],
          states: { "TicTacToe": "adopted", "App": "adopted", "WatchADemo": "adopted", "GameState": "adopted", "Rules": "adopted",
            "PlayAGame": "proven", "ChooseOpponent": "proven", "NewGameButton": "proven", "StatusLine": "proven", "BoardView": "proven", "GameReducer": "proven", "ComputerPlayer": "proven", "Stack": "proven", "Text": "proven", "Button": "proven", "Segmented": "proven" },
          inset: { kind: "shot", node: "PlayAGame", test: "draw", label: "7 screenshots, one verdict", verdict: "MATCHES" } },
        { id: "report", seconds: 8, branch: false, title: "Report, questions and review",
          caption: "Claude reports what it wrote, what ail_adopt said and each open question, and asks before adding the .gitattributes lines that collapse generated files and screenshots in review, but not the READMEs.",
          lines: ["✓ spec     no errors, 1 warning(s)"],
          states: { "TicTacToe": "adopted", "App": "adopted", "WatchADemo": "adopted", "GameState": "adopted", "Rules": "adopted",
            "PlayAGame": "proven", "ChooseOpponent": "proven", "NewGameButton": "proven", "StatusLine": "proven", "BoardView": "proven", "GameReducer": "proven", "ComputerPlayer": "proven", "Stack": "proven", "Text": "proven", "Button": "proven", "Segmented": "proven" },
          inset: { kind: "card", label: "The next ail build", lines: ["! open-question: PlayAGame has a reason nobody has confirmed yet", "ask: the product owner", "add the .gitattributes lines? yes", "**/shots/** linguist-generated=true", "**/shots/**/README.md -linguist-generated"] } },
        { id: "migrate", seconds: 14, branch: false, title: "Move to a new stack",
          caption: "Change the target, and run.app to start the new app, then run /ail:build. Every node is rebuilt, and an agent performs the same scenarios in it. Parts, the nodes that take props, are performed alone on a parts site.",
          lines: [
            "· PlayAGame: attempt 1 with claude-code",
            "✓ PlayAGame          compiled",
            "· starting the app: bun --port=4173 ./index.html",
            "· starting the parts site: bun --port=4174 ./parts.html",
            "· PlayAGame: an agent performs its scenarios in the app (http://localhost:4173)",
            "· BoardView: an agent performs its scenarios on the parts site (http://localhost:4174/)",
            "· PlayAGame: 7 screen(s) match its look",
            "✓ behavior 38 test(s) passed, typecheck ok"],
          states: { "TicTacToe": "fresh", "App": "fresh", "PlayAGame": "fresh", "WatchADemo": "fresh", "ChooseOpponent": "fresh", "NewGameButton": "fresh", "Stack": "fresh", "Text": "fresh",
            "Button": "fresh", "Segmented": "fresh", "BoardView": "fresh", "StatusLine": "fresh", "GameState": "fresh", "Rules": "fresh", "GameReducer": "fresh", "ComputerPlayer": "fresh" },
          inset: { kind: "shot", node: "PlayAGame", test: "new game", label: "Your app, rebuilt · localhost:4173", verdict: "MATCHES" } }
      ]
    examples
      ADOPT_SECOND_HALF.length => 5
      ADOPT_SECOND_HALF[2].id => "judge"
      ADOPT_SECOND_HALF[2].lines.length => 4
  uses  Walkthrough
```
