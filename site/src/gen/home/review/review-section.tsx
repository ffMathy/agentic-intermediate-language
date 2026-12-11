import { Section } from "../../parts/section/section";
import { SectionHeading } from "../../parts/section-heading/section-heading";
import { Stack } from "../../parts/stack/stack";
import { SamplePullRequest } from "./sample-pull-request/sample-pull-request";

/** a heading, a sample pull request, and a note on why it reads that way */
export function ReviewSection() {
  return (
    <Section id="review" tone="plain">
      <Stack dir="v" gap="space.6" align="stretch">
        <SectionHeading
          eyebrow="REVIEWING A CHANGE"
          text="Review the spec and the screens. That's all."
          lead="When the spec changes, ail build writes the code and the lock, and an agent performs every scenario the change touched, screenshotting each step. In the pull request, what the build wrote is committed but collapsed, screenshots included. What is left to read is what the spec now says, and each scenario's README: what the agent did, step by step, with the screen before each step and the verdict, beside the spec."
        />
        <SamplePullRequest />
        <p
          style={{
            fontSize: "var(--font-small)",
            lineHeight: 1.6,
            color: "var(--color-text-muted)",
            maxWidth: "var(--width-prose)",
            margin: 0,
          }}
        >
          {"This is how pull requests in this repository read: .gitattributes marks what ail build writes as generated, so GitHub collapses it, each scenario's README stays in the diff, and ail show checks puts every scenario, with its steps and screens, into the description. The code is still there, one click away, and the checks have already proven it does what the spec says."}
        </p>
      </Stack>
    </Section>
  );
}
