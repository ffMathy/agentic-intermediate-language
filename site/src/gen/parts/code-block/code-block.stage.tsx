import type { ComponentType } from "react";
import { CodeBlock } from "./code-block";

function ShownExactly() {
  return <CodeBlock lines={["a  b", "  c"]} label="Sample" />;
}

function TheThreadIsMarked() {
  return (
    <CodeBlock
      lines={["4. The computer never loses.", "5. New game"]}
      label="Spec excerpt"
      highlight={["never loses"]}
    />
  );
}

function ACaption() {
  return (
    <CodeBlock
      lines={["4. The computer never loses.", "5. New game"]}
      label="Spec excerpt"
      caption="examples/tictactoe/tictactoe.ail.md"
    />
  );
}

function ALongLineWrapsUnderItself() {
  return (
    <div style={{ width: "30ch", fontFamily: "var(--font-mono)", fontSize: "var(--font-code)" }}>
      <CodeBlock
        lines={["    because an instant answer feels like the player's own move did nothing"]}
        label="Spec excerpt"
      />
    </div>
  );
}

/** "CodeBlock is a part: an agent performs its scenarios on the parts site" */
export const stages: Record<string, ComponentType> = {
  "/parts/code-block/shown-exactly": ShownExactly,
  "/parts/code-block/the-thread-is-marked": TheThreadIsMarked,
  "/parts/code-block/a-caption": ACaption,
  "/parts/code-block/a-long-line-wraps-under-itself": ALongLineWrapsUnderItself,
};
