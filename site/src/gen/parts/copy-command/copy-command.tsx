import { useEffect, useState } from "react";
import { Stack } from "../stack/stack";

/** props: command: text */
export type CopyCommandProps = {
  command: string;
};

/** shows one command on a dark row with a "Copy" button at its right end */
export function CopyCommand({ command }: CopyCommandProps) {
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const id = setTimeout(() => {
      setCopied(false);
    }, 1500);
    return () => {
      clearTimeout(id);
    };
  }, [copied]);

  const press = () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }
    navigator.clipboard.writeText(command).then(
      () => {
        setCopied(true);
      },
      () => {},
    );
  };

  return (
    <Stack
      dir="h"
      gap="space.3"
      align="center"
      justify="between"
      pad="space.3"
      style={{
        background: "var(--color-code)",
        borderRadius: "var(--radius-md)",
        minWidth: 0,
      }}
    >
      <code
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "var(--font-code)",
          lineHeight: 1.5,
          color: "var(--color-code-text)",
          whiteSpace: "pre-wrap",
          overflowWrap: "anywhere",
          flex: "1 1 auto",
          minWidth: 0,
        }}
      >
        {command}
      </code>
      <button
        type="button"
        aria-label={`Copy ${command}`}
        onClick={press}
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "var(--font-tiny)",
          fontWeight: 600,
          color: "var(--color-code-text)",
          background: "transparent",
          border: "1px solid var(--color-code-border)",
          borderRadius: "var(--radius-sm)",
          padding: "var(--space-2) var(--space-3)",
          minHeight: "44px",
          cursor: "pointer",
          flex: "0 0 auto",
        }}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </Stack>
  );
}
