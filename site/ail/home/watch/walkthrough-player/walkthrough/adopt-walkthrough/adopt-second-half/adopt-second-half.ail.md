# Adopt second half

```ail
node AdoptSecondHalf : data   level: 3-system
  why   The last five chapters of the adopt walkthrough: from the end-to-end check to the new stack.   <- AdoptWalkthrough
  what
    ADOPT_SECOND_HALF: list of Beat = [
        { id: "checks", seconds: 8, branch: false, title: "A check for every scenario",
          caption: "Each flow gets an end-to-end check: one test per scenario, only what a user can see and do, so it works on the rebuilt app. It proves behaviour: it takes no screenshots.",
          lines: [
            "checks/e2e/app/play/play-a-game.e2e.ts",
            "test(\"X always starts\", async () => {",
            "  await expect(status(\"X's turn\").isVisible()).resolves.toBe(true);",
            "});"],
          states: { "PlayAGame": "writing", "App": "written", "NewGameButton": "written", "StatusLine": "written", "BoardView": "written", "ChooseOpponent": "written", "GameReducer": "written", "Rules": "written", "GameState": "written" },
          inset: { kind: "card", label: "One test per scenario", lines: ["X always starts", "taking turns", "a taken square can't be picked", "winning", "draw", "new game", "the computer answers"] } },
        { id: "prove", seconds: 11, branch: false, title: "Prove it on the old app",
          caption: "ail_adopt starts and seeds the old app and its API, runs each check, then stops everything. A failing check means the spec or the check is wrong, never the app.",
          lines: ["· starting the service api: npm run api", "· starting the app: npm start", "· seeding through the app: bun ../tictactoe-ail/checks/e2e/data.ts seed"],
          states: { "PlayAGame": "checking", "App": "written", "NewGameButton": "written", "StatusLine": "written", "BoardView": "written", "ChooseOpponent": "written", "GameReducer": "written", "Rules": "written", "GameState": "written" },
          inset: { kind: "card", label: "Run from outside the project", lines: ["// ail-derived-from: PlayAGame@5445e0669a18e44c", "a temp folder gets only AIL_APP_URL and AIL_API_URL", "✓ 7 tests pass against the old app", "everything stops, the app first"] } },
        { id: "judge", seconds: 12, branch: false, title: "A model checks the look",
          caption: "Once the checks pass, every node is recorded as built by the old app. Then /ail:build pictures each node with a look: its derived check renders the old app's own code, and one model call judges the screens together.",
          lines: [
            "✓ app      1 of 1 flow(s) behave as their spec says (run.legacy)",
            "    ✓ recorded 16 node(s) as built by the existing app in the lock file, so ail build only builds what changes from now on",
            "/ail:build",
            "· PlayAGame: deriving the check that tests and pictures its hand-written code",
            "· PlayAGame: proof screenshots taken",
            "· PlayAGame: comparing its screens with its look",
            "· PlayAGame: 7 screen(s) match its look",
            "✓ behavior 7 test(s) passed"],
          states: { "TicTacToe": "adopted", "App": "adopted", "WatchADemo": "adopted", "GameState": "adopted", "Rules": "adopted",
            "PlayAGame": "proven", "ChooseOpponent": "proven", "NewGameButton": "proven", "StatusLine": "proven", "BoardView": "proven", "GameReducer": "proven", "ComputerPlayer": "proven", "Stack": "proven", "Text": "proven", "Button": "proven", "Segmented": "proven" },
          inset: { kind: "shot", node: "PlayAGame", test: "draw", label: "7 screenshots, one verdict", verdict: "MATCHES" } },
        { id: "report", seconds: 8, branch: false, title: "Report, questions and review",
          caption: "Claude reports the nodes it wrote, what ail_adopt said and each open question with who could answer it, and asks before adding .gitattributes. Every build lists the question until answered.",
          lines: ["✓ spec     no errors, 1 warning(s)"],
          states: { "TicTacToe": "adopted", "App": "adopted", "WatchADemo": "adopted", "GameState": "adopted", "Rules": "adopted",
            "PlayAGame": "proven", "ChooseOpponent": "proven", "NewGameButton": "proven", "StatusLine": "proven", "BoardView": "proven", "GameReducer": "proven", "ComputerPlayer": "proven", "Stack": "proven", "Text": "proven", "Button": "proven", "Segmented": "proven" },
          inset: { kind: "card", label: "The next ail build", lines: ["! open-question: PlayAGame has a reason nobody has confirmed yet", "ask: the product owner", "add the .gitattributes lines? yes"] } },
        { id: "migrate", seconds: 14, branch: false, title: "Move to a new stack",
          caption: "Change the target and run /ail:build. The build hash includes the target, the checks' pin does not: every node is rebuilt, and the same checks prove the new app.",
          lines: [
            "· PlayAGame: deriving checks from its scenarios",
            "· PlayAGame: attempt 1 with claude-code",
            "· PlayAGame: 7 screen(s) match its look",
            "✓ PlayAGame          compiled",
            "! app      end-to-end checks not run: ail.config.json has no run.app saying how to start the app this project builds",
            "\"app\": { \"start\": \"bun --port=4173 ./index.html\", \"ready\": \"http://localhost:4173\", \"env\": { \"AIL_APP_URL\": \"http://localhost:4173\" } }",
            "· starting the app: bun --port=4173 ./index.html",
            "✓ app      1 of 1 flow(s) behave as their spec says (run.app)"],
          states: { "TicTacToe": "fresh", "App": "fresh", "PlayAGame": "fresh", "WatchADemo": "fresh", "ChooseOpponent": "fresh", "NewGameButton": "fresh", "Stack": "fresh", "Text": "fresh",
            "Button": "fresh", "Segmented": "fresh", "BoardView": "fresh", "StatusLine": "fresh", "GameState": "fresh", "Rules": "fresh", "GameReducer": "fresh", "ComputerPlayer": "fresh" },
          inset: { kind: "shot", node: "PlayAGame", test: "new game", label: "Your app, rebuilt · localhost:4173", verdict: "MATCHES" } }
      ]
    examples
      ADOPT_SECOND_HALF.length => 5
      ADOPT_SECOND_HALF[2].id => "judge"
      ADOPT_SECOND_HALF[2].lines.length => 8
  uses  Walkthrough
```
