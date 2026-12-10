import type { FunctionComponent } from "react";
import { ReadersTree } from "./readers-tree";

function TheStakeholdersLevel() {
  return <ReadersTree reader="stakeholder" />;
}

/** "ReadersTree is a part: an agent performs its scenarios on the parts site" */
export const stages: Record<string, FunctionComponent> = {
  "/home/readers/readers-tree/the-stakeholder-s-level": TheStakeholdersLevel,
};
