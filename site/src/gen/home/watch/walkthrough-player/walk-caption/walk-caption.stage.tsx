import { WalkCaption } from "./walk-caption";

function ABranchChapter() {
  return (
    <WalkCaption
      n={7}
      count={10}
      branch={true}
      title="Branch: the spec must decide"
      caption="Suppose only what had changed."
    />
  );
}

/** Scenario: a branch chapter */
export const stages = {
  "/home/watch/walkthrough-player/walk-caption/a-branch-chapter": ABranchChapter,
};
