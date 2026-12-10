import { useRef } from "react";
import type { KeyboardEvent } from "react";

type Walk = "build" | "adopt";

const keys: Walk[] = ["build", "adopt"];

const labels: Record<Walk, string> = {
  build: "ail build",
  adopt: "ail adopt",
};

const dotColors = [
  "var(--color-dot-red)",
  "var(--color-dot-amber)",
  "var(--color-dot-green)",
];

/** three window dots, the tabs "ail build" and "ail adopt", then the time played and the total time */
export function WalkTitleBar({
  tab,
  now,
  total,
  onPick,
}: {
  tab: Walk;
  now: string;
  total: string;
  onPick: (tab: Walk) => void;
}) {
  const refs = useRef<Record<Walk, HTMLButtonElement | null>>({
    build: null,
    adopt: null,
  });

  const onKeyDown = (key: Walk) => (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
      return;
    }
    event.preventDefault();
    const other: Walk = key === "build" ? "adopt" : "build";
    onPick(other);
    refs.current[other]?.focus();
  };

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-3)",
        padding: "var(--space-1) var(--space-3)",
        background: "var(--color-code-bar)",
        borderBottom: "1px solid var(--color-code-border)",
      }}
    >
      <div aria-hidden="true" style={{ display: "flex", gap: "6px" }}>
        {dotColors.map((color) => (
          <div
            key={color}
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: color,
            }}
          />
        ))}
      </div>
      <div
        role="tablist"
        aria-label="Walkthroughs"
        style={{ display: "flex", gap: "var(--space-1)" }}
      >
        {keys.map((key) => {
          const picked = key === tab;
          return (
            <button
              key={key}
              ref={(element) => {
                refs.current[key] = element;
              }}
              type="button"
              role="tab"
              id={`walk-tab-${key}`}
              aria-selected={picked}
              aria-controls="walk-panel"
              tabIndex={picked ? 0 : -1}
              onClick={() => onPick(key)}
              onKeyDown={onKeyDown(key)}
              style={{
                height: "44px",
                padding: "0 var(--space-3)",
                borderRadius: "var(--radius-md)",
                border: "none",
                fontFamily: "var(--font-mono)",
                fontSize: "var(--font-small)",
                fontWeight: 600,
                cursor: "pointer",
                background: picked ? "var(--color-code-pick)" : "transparent",
                color: picked ? "var(--color-code-text)" : "var(--color-code-muted)",
              }}
            >
              {labels[key]}
            </button>
          );
        })}
      </div>
      <p
        style={{
          margin: "0 0 0 auto",
          fontFamily: "var(--font-mono)",
          fontSize: "var(--font-small)",
          color: "var(--color-code-muted)",
        }}
      >
        <span style={{ color: "var(--color-code-text)" }}>{now}</span>
        {` / ${total}`}
      </p>
    </div>
  );
}
