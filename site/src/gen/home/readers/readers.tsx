import { useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import { Section } from "../../parts/section/section";
import { SectionHeading } from "../../parts/section-heading/section-heading";
import { Stack } from "../../parts/stack/stack";
import { ReadersTree } from "./readers-tree/readers-tree";

type Reader = "stakeholder" | "design" | "engineer";

const readers: Reader[] = ["stakeholder", "design", "engineer"];

const names: Record<Reader, string> = {
  stakeholder: "Stakeholder",
  design: "Design",
  engineer: "Engineer",
};

const levels: Record<Reader, string> = {
  stakeholder: "PRODUCT LEVEL",
  design: "EXPERIENCE LEVEL",
  engineer: "SYSTEM LEVEL",
};

const texts: Record<Reader, string> = {
  stakeholder:
    "Reads the six promises at the top and the scenarios under them in plain words, and can sign off on “The computer never loses.” without reading any code.",
  design:
    "Reads the scenarios, the layout in design tokens, and every word on screen, such as “X's turn”, “X wins!” and “New game”.",
  engineer:
    "Reads everything down to the contracts and the algorithms: the types, the examples that run as tests, such as evaluate(boardFrom(\"XOX/XOO/OXX\")) => ({ kind: \"draw\" }), and the full minimax that keeps “never loses”, checked against every possible game.",
};

const colors: Record<Reader, string> = {
  stakeholder: "var(--color-level-product)",
  design: "var(--color-level-experience)",
  engineer: "var(--color-level-system)",
};

const tabsStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
  gap: "var(--space-2)",
  maxWidth: "640px",
};

const tabStyle: CSSProperties = {
  height: "44px",
  padding: "0 var(--space-4)",
  borderRadius: "var(--radius-md)",
  fontFamily: "var(--font-sans)",
  fontSize: "var(--font-small)",
  fontWeight: 600,
  cursor: "pointer",
};

const panelStyle: CSSProperties = {
  background: "var(--color-surface)",
  border: "1px solid var(--color-border)",
  borderRadius: "var(--radius-lg)",
  padding: "clamp(16px, 4vw, 24px)",
};

const textStyle: CSSProperties = {
  fontSize: "var(--font-lead)",
  lineHeight: 1.6,
  color: "var(--color-text)",
  maxWidth: "var(--width-prose)",
  margin: 0,
};

/** Explain why levels exist: each level of the tree is written for one kind of reader, and each reader's view goes only as deep as they need. */
export function Readers() {
  const [reader, setReader] = useState<Reader>("stakeholder");
  const tabRefs = useRef<Record<Reader, HTMLButtonElement | null>>({
    stakeholder: null,
    design: null,
    engineer: null,
  });

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, key: Reader) => {
    const index = readers.indexOf(key);
    let next: Reader | null = null;
    if (event.key === "ArrowRight") {
      next = readers[(index + 1) % readers.length];
    } else if (event.key === "ArrowLeft") {
      next = readers[(index - 1 + readers.length) % readers.length];
    }
    if (next === null) {
      return;
    }
    event.preventDefault();
    setReader(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section id="readers" tone="plain">
      <SectionHeading
        text="One spec, three readers"
        lead="Each level of the tree is written for one kind of reader. Pick a reader to see which level is theirs: they start at the top and stop where the detail stops mattering to them."
      />
      <div role="tablist" aria-label="Readers" style={tabsStyle}>
        {readers.map((key) => {
          const picked = key === reader;
          const toneStyle: CSSProperties = picked
            ? {
                background: colors[key],
                border: `1px solid ${colors[key]}`,
                color: "var(--color-on-accent)",
              }
            : {
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                color: "var(--color-text)",
              };
          return (
            <button
              key={key}
              ref={(element) => {
                tabRefs.current[key] = element;
              }}
              type="button"
              role="tab"
              id={`reader-tab-${key}`}
              aria-selected={picked}
              aria-controls="reader-panel"
              tabIndex={picked ? 0 : -1}
              onClick={() => setReader(key)}
              onKeyDown={(event) => onKeyDown(event, key)}
              style={{ ...tabStyle, ...toneStyle }}
            >
              {names[key]}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id="reader-panel"
        aria-labelledby={`reader-tab-${reader}`}
        style={panelStyle}
      >
        <Stack dir="v" gap="space.4" align="stretch">
          <div
            style={{
              fontSize: "var(--font-tiny)",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: colors[reader],
            }}
          >
            {levels[reader]}
          </div>
          <p style={textStyle}>{texts[reader]}</p>
          <ReadersTree reader={reader} />
        </Stack>
      </div>
    </Section>
  );
}
