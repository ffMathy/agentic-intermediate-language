# StopProof · the proof

✅ **Holds.** In the sixth stop (the PROOF article that the Journey nav's '6 Proof' link points to as #stop-6) there is a level 3 heading "Proof: the verify line becomes a test that plays every game." The "Derived check excerpt" region, which I scrolled to by name, shows all seven lines: "// ail-derived-from: ComputerPlayer@c3511cdd0bcb0d19", "test("never loses", () =&gt; {", "…", "explore(Array(9).fill(null), "X");", "expect(games).toBeGreaterThan(0);", "expect(xWins).toBe(0);", "});". "never loses" is highlighted in yellow, and so is "expect(xWins).toBe(0);".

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

_Each screen is the app just before the agent's action, or what it showed while the agent watched._

1. before: scroll to “Proof: the verify line becomes a test t…”<br>
   <img src="step-01.png" width="320" alt="step 1: before: scroll to “Proof: the verify line becomes a test t…”">

2. before: scroll to “Derived check excerpt”<br>
   <img src="step-02.png" width="320" alt="step 2: before: scroll to “Derived check excerpt”">

**The screen it ended on**

<img src="final.png" width="480" alt="the proof: the final screen">
