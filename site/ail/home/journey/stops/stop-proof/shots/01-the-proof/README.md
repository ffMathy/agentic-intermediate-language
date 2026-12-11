# StopProof · the proof

✅ **Holds.** Article stop-6 ("proof PROOF") has the level 3 heading "Proof: the verify line becomes a test that plays every game." The region "Derived check excerpt" shows seven lines: "// ail-derived-from: ComputerPlayer@c3511cdd0bcb0d19", "test(\"never loses\", () =&gt; {", "…", "explore(Array(9).fill(null), \"X\");", "expect(games).toBeGreaterThan(0);", "expect(xWins).toBe(0);", "});". "never loses" has a yellow highlight, and so does "expect(xWins).toBe(0);".

_An agent performed this in the running app: it read the spec, set the scenario up through the app, and judged the screen it ended on. Nobody wrote a test for it._

**The scenario**

```gherkin
Scenario: the proof
Given the page is open
Then the article "stop-6" has the level 3 heading "Proof: the verify line becomes a test that plays every game."
And the region named "Derived check excerpt" shows its seven lines, with "never loses" highlighted
```

**Test data**

- nothing typed or made beyond what the steps below show

**Steps** (2)

_Each screen is the app after what happened before it: the agent's action, or a moment while the agent watched._

1. at the start<br>
   <img src="step-01.png" width="512" alt="step 1: at the start">

2. after: scroll to “Proof: the verify line becomes a test t…”<br>
   <img src="step-02.png" width="512" alt="step 2: after: scroll to “Proof: the verify line becomes a test t…”">

**The screen it ended on**, after: scroll to “Derived check excerpt”

<img src="final.png" width="512" alt="the proof: the final screen">
