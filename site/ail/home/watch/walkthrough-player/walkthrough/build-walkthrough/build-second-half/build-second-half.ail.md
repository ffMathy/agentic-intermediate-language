# Build second half

```ail
node BuildSecondHalf : data   level: 3-system
  why   The last five chapters of the build walkthrough: from the agent performing the scenarios to the final report.   <- BuildWalkthrough
  what
    BUILD_SECOND_HALF: list of Beat = [
        { id: "perform", seconds: 10, branch: false, title: "An agent performs the scenarios",
          caption: "The app starts, and an agent does what each scenario says, as a person would, screenshotting every step. A model compares the screens with the look and copy. What it finds wrong is rebuilt with its findings, then performed again.",
          lines: [
            "· starting the app: bun --port=4173 ./index.html",
            "· WatchADemo: an agent performs its scenarios in the app (http://localhost:4173)",
            "·   WatchADemo · the computer plays both sides: click “Watch” (done; then you watched 6 screen(s), shown to you now)",
            "· WatchADemo · the computer plays both sides: holds",
            "· WatchADemo: 4 screen(s) match its look",
            "· App: 2 screen(s) match its look"],
          states: { "WatchADemo": "checking", "App": "checking" },
          inset: { kind: "shot", node: "WatchADemo", test: "perfect play ends in a draw", label: "WatchADemo: 4 screens judged against its look", verdict: "MATCHES" } },
        { id: "stop", seconds: 8, branch: true, title: "Branch: the spec must decide",
          caption: "Suppose only what said 500 ms. The compiler won't pick a pace: it replies STOP with a question, its dependants wait, and the answer goes into the spec.",
          lines: [
            "? WatchADemo         stopped: `what` says one move every 500 ms, but `how` decides one move every 600 ms and `binds` waits 600 ms. Which pace is it?",
            "… App                skipped: waiting for WatchADemo",
            "",
            "✓ spec     no errors",
            "✗ build    2 output(s) not built from the current spec — run `ail build`",
            "✗ behavior 1 node(s) failed",
            "",
            "The spec doesn't decide the questions above. Answer them in the .ail.md files, then build again."],
          states: { "WatchADemo": "stopped", "App": "skipped" },
          inset: { kind: "card", label: "Branch: a what-if", lines: ["STOP: which pace is it?", "what says 500 ms; how and binds say 600 ms", "the answer goes into ail/app/demo/demo.ail.md", "never into src/gen", "… App waits for WatchADemo"] } },
        { id: "proof", seconds: 9, branch: false, title: "Proof beside the spec",
          caption: "Each scenario gets a folder beside the spec: a screenshot of every step, and a README with the steps, the test data and the verdict. In a pull request the screenshots are collapsed and the READMEs stay, so reviewers read them.",
          lines: [],
          states: { "WatchADemo": "proven", "App": "proven" },
          inset: { kind: "card", label: "ail/app/demo/shots/02-the-computer-plays-both-sides/", lines: ["README.md: steps, test data, verdict", "step-01.png … step-07.png", "final.png"] } },
        { id: "lock", seconds: 7, branch: false, title: "Recorded in the lock",
          caption: "The lock records the new compile hash, a hash of each file and who built it, and what the passing checks were checked against. A node nothing changed for is not checked again; a hand-edited file is rebuilt.",
          lines: [],
          states: { "WatchADemo": "proven", "App": "proven" },
          inset: { kind: "card", label: "ail.lock.json", lines: ["\"WatchADemo\": {", "  \"hash\": \"<new 64-hex>\",", "  \"files\": { \"src/gen/app/demo/watch-a-demo.tsx\": \"<sha256>\" },", "  \"by\": \"claude-code\"", "}", "\"checked\": { \"WatchADemo\": { \"key\": \"<64-hex>\", \"tests\": [ … 4 ] } }"] } },
        { id: "summary", seconds: 8, branch: false, title: "Everything checks out",
          caption: "The report prints last: what was built, then the checks of what changed. CI checks the same without a model: the spec, that every file was built from it, and that the lock records passing checks for it.",
          lines: [
            "✓ WatchADemo         compiled",
            "✓ App                compiled",
            "",
            "· checks  2 node(s) changed since their checks last passed; 14 unchanged, not run again",
            "✓ spec     no errors",
            "✓ build    16 node(s) up to date",
            "✓ behavior 6 test(s) passed, typecheck ok"],
          states: { "WatchADemo": "proven", "App": "proven" },
          inset: { kind: "shot", node: "WatchADemo", test: "the computer plays both sides", label: "WatchADemo at the end of “the computer plays both sides”" } }
      ]
    examples
      BUILD_SECOND_HALF.length => 5
      BUILD_SECOND_HALF[1].id => "stop"
      BUILD_SECOND_HALF[1].lines.length => 8
  uses  Walkthrough
```
