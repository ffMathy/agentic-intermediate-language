import type { ComponentType } from "react";
import { Stack } from "./stack";

function ChildrenKeepTheirOrder() {
  return (
    <Stack dir="v">
      <span>a</span>
      <span>b</span>
      <span>c</span>
    </Stack>
  );
}

/** "children keep their order" */
export const stages: Record<string, ComponentType> = {
  "/ui/stack/children-keep-their-order": ChildrenKeepTheirOrder,
};
