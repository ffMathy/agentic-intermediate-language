import { useState, useSyncExternalStore } from "react";
import { PlayAGame } from "./play/play-a-game";
import { WatchADemo } from "./demo/watch-a-demo";
import { KitGallery } from "../ui/kit-gallery/kit-gallery";
import { Stack } from "../ui/stack/stack";
import { Segmented } from "../ui/segmented/segmented";

type Area = "play" | "watch";

const modeOptions: { value: Area; label: string }[] = [
  { value: "play", label: "Play" },
  { value: "watch", label: "Watch" },
];

function subscribeToAddress(onChange: () => void): () => void {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

function addressEndsWithKit(): boolean {
  return window.location.href.endsWith("#kit");
}

/** two areas, "Play" and "Watch", picked with one control named "Mode"; "Play" is shown first */
export function App() {
  const [area, setArea] = useState<Area>("play");
  const kit = useSyncExternalStore(subscribeToAddress, addressEndsWithKit);

  if (kit) {
    return <KitGallery />;
  }

  return (
    <Stack
      dir="v"
      gap="space.4"
      align="stretch"
      pad="space.6"
      style={{
        maxWidth: "360px",
        marginLeft: "auto",
        marginRight: "auto",
        background: "var(--color-surface)",
      }}
    >
      <Segmented
        label="Mode"
        options={modeOptions}
        value={area}
        onChange={(a: Area) => setArea(a)}
      />
      {area === "play" ? <PlayAGame key="play" /> : <WatchADemo key="watch" />}
    </Stack>
  );
}
