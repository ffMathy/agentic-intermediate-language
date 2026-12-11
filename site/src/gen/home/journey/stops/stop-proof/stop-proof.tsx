import { JourneyStop } from "../../journey-stop/journey-stop";
import { ProofScreens } from "./proof-screens/proof-screens";

/** the sixth stop, in the build color, showing the derived check, and screenshots of the screens the demo's checks end on */
export function StopProof() {
  return (
    <JourneyStop
      number={6}
      color="color.level.build"
      depth="proof"
      chip="PROOF"
      reader="everyone: a green check means the sentence at the top is true"
      headline="Proof: the verify line becomes a test that plays every game."
      explanation="The verify line from the system level became a derived check, pinned to a hash of the node: it plays every possible game against the computer and asserts that X never wins. What people see is proven too, with no test code: an agent performs every scenario in the running app, as a person would, screenshotting each step, and a model compares the screens with the spec's look. The screenshots and a README of each scenario's steps and verdict are committed beside the spec they prove, so a reviewer sees exactly what was proven, next to what it was proven against. Every ail build checks what changed, and CI confirms it."
      lines={[
        "// ail-derived-from: ComputerPlayer@c3511cdd0bcb0d19",
        "test(\"never loses\", () => {",
        "  …",
        "  explore(Array(9).fill(null), \"X\");",
        "  expect(games).toBeGreaterThan(0);",
        "  expect(xWins).toBe(0);",
        "});",
      ]}
      label="Derived check excerpt"
      file="examples/tictactoe/checks/engine/computer-player/computer-player.test.ts"
      highlight={["never loses", "expect(xWins).toBe(0);"]}
      turnsInto="A green ail build, and committed screenshots of what it proved. If a change to the spec or the code ever let X win, or changed how the game looks, the build would fail and the change would be rejected."
      figure={<ProofScreens />}
    />
  );
}
