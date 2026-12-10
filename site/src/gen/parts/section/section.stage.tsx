import { Section } from "./section";

/** Scenario: an anchored band */
function AnAnchoredBand() {
  return (
    <Section id="journey" tone="plain" label="Journey">
      Hello
    </Section>
  );
}

/** stage: a part's stage exports `stages` */
export const stages = {
  "/parts/section/an-anchored-band": AnAnchoredBand,
};
