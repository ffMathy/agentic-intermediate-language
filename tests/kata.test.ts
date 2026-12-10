import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { checkKeys } from "../src/checked.ts";
import { readLock } from "../src/lock.ts";
import { plan } from "../src/plan.ts";
import { agentVerified, loadProject } from "../src/project.ts";
import { pass, verifyProject } from "../src/verify.ts";
import { KATA } from "./helpers.ts";

const installed = existsSync(join(KATA, "node_modules", "react"));

test("the kata's generated code is fresh, matches the lock, and passes every IL check", () => {
  const p = loadProject(KATA);
  expect(plan(p).filter((e) => e.status !== "fresh")).toEqual([]);
  // What an agent verified in the app, the lock records, for the node as it is now: no test runs it here.
  const keys = checkKeys(p)!;
  const lock = readLock(p);
  const agentNodes = p.ordered.filter(agentVerified);
  expect(agentNodes.filter((n) => lock.checked?.[n.name]?.key !== keys.get(n.name)).map((n) => n.name)).toEqual([]);
  if (!installed) return console.warn("skipping kata verification: run `bun install` in examples/tictactoe");
  const r = verifyProject(p, undefined, new Map(agentNodes.map((n) => [n.name, pass("tests", "verified by an agent, as the lock records")])));
  const failed = r.results.flatMap((x) => x.checks.filter((c) => !c.ok).map((c) => `${x.node} ${c.kind}: ${c.detail}`));
  expect(failed).toEqual([]);
  expect(r.ok).toBe(true);
}, 60_000);
