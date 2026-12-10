import { useId, useState } from "react";
import { Stack } from "../stack/stack";
import { Text } from "../text/text";
import { Segmented } from "../segmented/segmented";
import type { Opponent } from "../../engine/game-state/game-state";

/** Each part of the kit can be seen and tried on its own, in the states its scenarios name, so what it does is shown on a screen. */
export function KitGallery() {
  const [asked, setAsked] = useState<Opponent[]>([]);
  const stackHeadingId = useId();
  const segmentedHeadingId = useId();

  const options: { value: Opponent; label: string }[] = [
    { value: "friend", label: "Friend" },
    { value: "computer", label: "Computer" },
  ];

  const askedText =
    asked.length === 0
      ? "Asked for: nothing yet"
      : `Asked for: ${asked.join(", ")}`;

  return (
    <Stack
      dir="v"
      gap="space.6"
      align="stretch"
      pad="space.6"
      style={{ maxWidth: "360px", marginLeft: "auto", marginRight: "auto" }}
    >
      <h1 style={{ margin: 0 }}>
        <Text variant="mark">UI kit</Text>
      </h1>
      <section aria-labelledby={stackHeadingId}>
        <Stack dir="v" gap="space.2" align="stretch">
          <h2 id={stackHeadingId} style={{ margin: 0 }}>
            <Text variant="status">Stack</Text>
          </h2>
          <Stack dir="v" gap="space.2">
            <Text variant="body">a</Text>
            <Text variant="body">b</Text>
            <Text variant="body">c</Text>
          </Stack>
        </Stack>
      </section>
      <section aria-labelledby={segmentedHeadingId}>
        <Stack dir="v" gap="space.2" align="stretch">
          <h2 id={segmentedHeadingId} style={{ margin: 0 }}>
            <Text variant="status">Segmented</Text>
          </h2>
          <Segmented
            label="Opponent"
            options={options}
            value={"friend" as Opponent}
            onChange={(v: Opponent) => setAsked((prev) => [...prev, v])}
          />
          <Text variant="body" color="color.text.muted">
            {askedText}
          </Text>
        </Stack>
      </section>
    </Stack>
  );
}
