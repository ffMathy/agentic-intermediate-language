import type { CSSProperties } from "react";

export type ScenarioReadmeStep = {
  caption: string;
  src: string;
};

export type ScenarioReadmeProps = {
  path: string;
  node: string;
  test: string;
  ok: boolean;
  why: string;
  steps: ScenarioReadmeStep[];
  src: string;
};

const fileStyle: CSSProperties = {
  border: "1px solid var(--color-border)",
  borderRadius: "var(--radius-md)",
  overflow: "hidden",
  background: "var(--color-surface)",
  minWidth: 0,
};

const filebarStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--space-2)",
  padding: "var(--space-2) var(--space-3)",
  background: "var(--color-surface-raised)",
  borderBottom: "1px solid var(--color-border)",
};

const pathStyle: CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "var(--font-tiny)",
  color: "var(--color-text)",
  overflowWrap: "anywhere",
  flex: "1 1 200px",
};

const tagStyle: CSSProperties = {
  padding: "2px var(--space-2)",
  borderRadius: "var(--radius-pill)",
  fontSize: "var(--font-micro)",
  fontWeight: 700,
  letterSpacing: "0.04em",
  background: "var(--color-step-check)",
  color: "var(--color-on-accent)",
};

const bodyStyle: CSSProperties = {
  padding: "var(--space-3) clamp(12px, 3vw, 20px) var(--space-4)",
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
  fontSize: "var(--font-small)",
  lineHeight: 1.6,
  color: "var(--color-text)",
};

const headingStyle: CSSProperties = {
  margin: 0,
  paddingBottom: "var(--space-2)",
  borderBottom: "1px solid var(--color-border)",
  fontSize: "var(--font-lead)",
  fontWeight: 700,
  color: "var(--color-text)",
};

const verdictStyle: CSSProperties = {
  margin: 0,
};

const labelStyle: CSSProperties = {
  margin: 0,
  fontWeight: 700,
};

const stepsStyle: CSSProperties = {
  listStyle: "none",
  margin: 0,
  padding: 0,
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(min(150px, 100%), 1fr))",
  gap: "var(--space-3)",
};

const stepStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-1)",
  minWidth: 0,
  fontSize: "var(--font-tiny)",
  color: "var(--color-text-muted)",
};

const captionStyle: CSSProperties = {
  overflowWrap: "anywhere",
};

const thumbStyle: CSSProperties = {
  display: "block",
  width: "100%",
  height: "auto",
  boxSizing: "border-box",
  background: "var(--color-surface)",
  border: "1px solid var(--color-border)",
  borderRadius: "var(--radius-sm)",
};

const endingStyle: CSSProperties = {
  display: "block",
  width: "100%",
  maxWidth: "320px",
  height: "auto",
  boxSizing: "border-box",
  background: "var(--color-surface)",
  border: "1px solid var(--color-border)",
  borderRadius: "var(--radius-md)",
};

/** a file of the pull request: its path and a tag saying it is a README, then the README rendered */
export function ScenarioReadme({
  path,
  node,
  test,
  ok,
  why,
  steps,
  src,
}: ScenarioReadmeProps) {
  return (
    <section role="region" aria-label={path} style={fileStyle}>
      <div style={filebarStyle}>
        <span style={pathStyle}>{path}</span>
        <span style={tagStyle}>README</span>
      </div>
      <div style={bodyStyle}>
        <h4 style={headingStyle}>{`${node} · ${test}`}</h4>
        <p style={verdictStyle}>
          <span
            style={{
              fontWeight: 700,
              color: ok ? "var(--color-pass)" : "var(--color-player-o)",
            }}
          >
            {ok ? "✅ Holds." : "❌ Does not hold."}
          </span>
          {" "}
          {why}
        </p>
        {steps.length > 0 && (
          <p style={labelStyle}>{`Steps (${steps.length})`}</p>
        )}
        {steps.length > 0 && (
          <ol style={stepsStyle}>
            {steps.map((step, index) => (
              <li key={index} style={stepStyle}>
                <span style={captionStyle}>{`${index + 1}. ${step.caption}`}</span>
                <img
                  src={step.src}
                  alt={`step ${index + 1}: ${step.caption}`}
                  style={thumbStyle}
                />
              </li>
            ))}
          </ol>
        )}
        <p style={labelStyle}>The screen it ended on</p>
        <img src={src} alt={`${test}: the final screen`} style={endingStyle} />
      </div>
    </section>
  );
}
