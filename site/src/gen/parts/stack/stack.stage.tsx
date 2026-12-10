import type { FunctionComponent } from "react";
import { Stack } from "./stack";

function ChildrenKeepTheirOrder() {
  return (
    <Stack dir="v">
      <div>a</div>
      <div>b</div>
      <div>c</div>
    </Stack>
  );
}

/** "Stack is a part: an agent performs its scenarios on the parts site, a separate app that shows each part alone, one page per scenario" */
export const stages: Record<string, FunctionComponent> = {
  "/parts/stack/children-keep-their-order": ChildrenKeepTheirOrder,
};
