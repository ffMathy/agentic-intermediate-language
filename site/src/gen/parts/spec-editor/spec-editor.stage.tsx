import { SpecEditor } from "./spec-editor";

function ReadableBeforeTheEditorLoads() {
  return (
    <SpecEditor
      text="node A : fn   level: 3-system"
      path="a.ail.md"
      label="Source of a.ail.md"
    />
  );
}

/** "readable before the editor loads" */
export const stages = {
  "/parts/spec-editor/readable-before-the-editor-loads":
    ReadableBeforeTheEditorLoads,
};
