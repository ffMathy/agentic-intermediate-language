import type { CSSProperties } from "react";

export type SegmentedOption<V extends string> = {
  value: V;
  label: string;
};

export type SegmentedProps<V extends string> = {
  label: string;
  options: SegmentedOption<V>[];
  value: V;
  onChange: (value: V) => void;
};

const groupStyle: CSSProperties = {
  display: "flex",
  width: "100%",
  boxSizing: "border-box",
  border: "1px solid var(--color-border)",
  borderRadius: "var(--radius-md)",
  padding: "var(--space-1)",
  gap: "var(--space-1)",
  background: "var(--color-surface-raised)",
};

const optionStyle: CSSProperties = {
  flex: "1 1 0",
  minWidth: 0,
  paddingTop: "var(--space-2)",
  paddingBottom: "var(--space-2)",
  paddingLeft: "var(--space-4)",
  paddingRight: "var(--space-4)",
  borderRadius: "var(--radius-md)",
  border: "none",
  cursor: "pointer",
  font: "inherit",
};

const pickedStyle: CSSProperties = {
  ...optionStyle,
  background: "var(--color-surface)",
  color: "var(--color-text)",
  fontWeight: 600,
};

const otherStyle: CSSProperties = {
  ...optionStyle,
  background: "transparent",
  color: "var(--color-text-muted)",
  fontWeight: 400,
};

/** "a group of options with exactly one picked, named with its label; picking an option asks for that option's value; what shows as picked follows the value it is given" */
export function Segmented<V extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedProps<V>) {
  return (
    <div role="radiogroup" aria-label={label} style={groupStyle}>
      {options.map((option) => {
        const picked = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={picked}
            style={picked ? pickedStyle : otherStyle}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
