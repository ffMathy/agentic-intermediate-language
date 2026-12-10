import { Text } from "./text";

/** Text alone, one page per scenario */
export const stages = {
  "/ui/text/content-is-shown": function ContentIsShown() {
    return <Text variant="status">X wins!</Text>;
  },
};
