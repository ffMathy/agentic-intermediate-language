import type { FunctionComponent } from "react";
import { SectionHeading } from "./section-heading";

/** Scenario: a full heading */
function AFullHeading() {
  return (
    <SectionHeading
      eyebrow="THE JOURNEY"
      text="Follow one sentence all the way down"
      lead="Read on."
    />
  );
}

/** Scenario: just a heading */
function JustAHeading() {
  return <SectionHeading text="Start in two minutes" />;
}

/** SectionHeading is a part: an agent performs its scenarios on the parts site, one page per scenario */
export const stages: Record<string, FunctionComponent> = {
  "/parts/section-heading/a-full-heading": AFullHeading,
  "/parts/section-heading/just-a-heading": JustAHeading,
};
