import { useSyncExternalStore } from "react";
import { CopyCommand } from "./copy-command";

let held = "";
const listeners = new Set<() => void>();

const workingClipboard = {
  writeText: (text: string): Promise<void> => {
    held = text;
    listeners.forEach((listener) => {
      listener();
    });
    return Promise.resolve();
  },
};

if (typeof navigator !== "undefined") {
  Object.defineProperty(navigator, "clipboard", {
    value: workingClipboard,
    configurable: true,
  });
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const getHeld = () => held;

function Copying() {
  const clipboard = useSyncExternalStore(subscribe, getHeld, getHeld);
  return (
    <div>
      <CopyCommand command="ail build" />
      <p>Clipboard holds: {clipboard}</p>
    </div>
  );
}

/** a part's stage exports `stages`: an object from each of its page paths to a React function component */
export const stages = {
  "/parts/copy-command/copying": Copying,
};
