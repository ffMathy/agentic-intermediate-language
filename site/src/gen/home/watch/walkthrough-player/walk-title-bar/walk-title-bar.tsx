import { useRef } from "react";
import type { KeyboardEvent } from "react";

export type WalkTab = "build" | "adopt";

export type WalkTitleBarProps = {
  tab: WalkTab;
  now: string;
  total: string;
  onPick: (tab: WalkTab) => void;
};

const TABS: { key: WalkTab; label: string }[] = [
  { key: "build", label: "ail build" },
  { key: "adopt", label: "ail adopt" },
];

const DOT_COLORS = [
  "var(--color-dot-red)",
  "var(--color-dot-amber)",
  "var(--color-dot-green)",
];

/** "three window dots, the tabs "ail build" and "ail adopt", then the time played and the total time" */
export function WalkTitleBar({ tab, now, total, onPick }: WalkTitleBarProps) {
  const buildRef = useRef<HTMLButtonElement>(null);
  const adoptRef = useRef<HTMLButtonElement>(null);

  const handleKeyDown = (key: WalkTab) => (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
      return;
    }
    event.preventDefault();
    const other: WalkTab = key === "build" ? "adopt" : "build";
    onPick(other);
    const target = other === "build" ? buildRef.current : adoptRef.current;
    target?.focus();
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
        {DOT_COLORS.map((color) => (
          <span
            key={color}
            style={{
              display: "block",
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
        {TABS.map(({ key, label }) => {
          const picked = key === tab;
          return (
            <button
              key={key}
              ref={key === "build" ? buildRef : adoptRef}
              type="button"
              role="tab"
              id={`walk-tab-${key}`}
              aria-selected={picked}
              aria-controls="walk-panel"
              tabIndex={picked ? 0 : -1}
              onClick={() => onPick(key)}
              onKeyDown={handleKeyDown(key)}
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
              {label}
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
