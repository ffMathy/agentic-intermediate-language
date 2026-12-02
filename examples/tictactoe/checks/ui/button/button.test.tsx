// ail-derived-from: Button@0cc1573f62b99db2
import { afterEach, expect, test } from "bun:test";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Button } from "../../../src/gen/ui/button/button";

afterEach(() => {
  cleanup();
});

test("pressing", () => {
  let runs = 0;
  const onPress = (): void => {
    runs += 1;
  };
  render(
    <Button variant="primary" onPress={onPress}>
      New game
    </Button>,
  );
  fireEvent.click(screen.getByRole("button", { name: "New game" }));
  expect(runs).toBe(1);
});
