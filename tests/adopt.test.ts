// `ail adopt`: a spec written for an existing app, proved against it.
import { expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { adopt } from "../src/adopt.ts";
import { compileHash } from "../src/hash.ts";
import { lint } from "../src/lint.ts";
import { loadProject } from "../src/project.ts";
import { freePort, load, mockFile, tempProject, specFile } from "./helpers.ts";


test("sources are provenance: they change no hash and never reach a compiler", async () => {
  const { buildContext } = await import("../src/context.ts");
  const dir = tempProject("areas");
  const before = load(dir);
  const n = before.nodes.get("Price")!;
  const f = join(dir, n.file);
  writeFileSync(f, readFileSync(f, "utf8").replace("node Price : fn", "node Price : fn").replace(/(node Price[^\n]*\n)/, `$1  sources   ASANA-1234; interview with the shop owner, 2026-11-19\n`));
  const after = load(dir);
  expect(after.nodes.get("Price")!.sections.some((s) => s.key === "sources")).toBe(true);
  expect(compileHash(after, after.nodes.get("Price")!)).toBe(compileHash(before, n));
  expect(buildContext(after, after.nodes.get("Price")!)).not.toContain("ASANA-1234");
  expect(lint(after).filter((d) => d.code === "unknown-section")).toEqual([]);
});

test("a reason nobody could confirm stays visible as a warning", () => {
  const dir = tempProject("areas");
  const p = load(dir);
  const f = join(dir, p.nodes.get("Price")!.file);
  writeFileSync(f, readFileSync(f, "utf8").replace(/(node Price[^\n]*\n)/, `$1  how       round down\n              because "unknown, confirm with the owner"\n`));
  const d = lint(load(dir)).filter((x) => x.code === "open-question");
  expect(d.length).toBe(1);
  expect(d[0]!.severity).toBe("warning");
});

// A flow an agent performs: it has no test code, only its scenarios.
const CHECKOUT = (scenario = "paying", then = "the receipt is shown") =>
  `\`\`\`ail\nnode Checkout : flow   level: 3-system\n  why   People pay.   <- AreaA\n  what\n    Scenario: ${scenario}\n      Then ${then}\n\`\`\`\n`;
const html = (body: string) => `new Response(${JSON.stringify(`<!doctype html><html><body>${body}</body></html>`)}, { headers: { "content-type": "text/html" } })`;
/** The agent, as the mock plays it: Checkout's scenario holds. */
const agent = (dir: string, why = "The receipt is shown.") =>
  `mock:${mockFile(dir, { "Checkout#perform": [JSON.stringify({ do: "done", pass: true, why })] })}`;
function withCheckout(dir: string, spec = CHECKOUT()) {
  const area = join(dir, "a", "a.ail.md");
  writeFileSync(area, readFileSync(area, "utf8").replace("  uses  Price", "  uses  Price\n  children  Checkout"));
  writeFileSync(specFile(dir, "a/checkout/checkout.ail.md"), spec);
}

test("without a run entry, a model works out how to start the app, then the agent performs in it and it is saved", async () => {
  const dir = tempProject("areas");
  withCheckout(dir);
  const port = freePort();
  writeFileSync(join(dir, "server.ts"), `Bun.serve({ port: ${port}, fetch: () => ${html("<h1>Receipt</h1>")} });`);
  const start = `bun server.ts`;
  const model = `mock:${mockFile(dir, {
    "legacy#start-app": [JSON.stringify({ start, url: `http://127.0.0.1:${port}/`, timeout: 20 })],
    "Checkout#perform": [JSON.stringify({ do: "done", pass: true, why: "The receipt is shown." })],
  })}`;
  const r = await adopt(load(dir), { models: [model] });
  expect(r.ok).toBe(true);
  expect(r.app).toBe("run.legacy");
  expect(JSON.parse(readFileSync(join(dir, "ail.config.json"), "utf8")).run.legacy).toMatchObject({ start, ready: `http://127.0.0.1:${port}/` });
  // It starts the app and a browser, as the test after it does: 5 s, the default, ran out on CI.
}, 60_000);

test("when a model says the app can't be started here, adopt says why", async () => {
  const dir = tempProject("areas");
  withCheckout(dir);
  const model = `mock:${mockFile(dir, { "legacy#start-app": ['{"cannot": "it is an iOS app: it needs a simulator"}'] })}`;
  const r = await adopt(load(dir), { models: [model] });
  expect(r.ok).toBe(false);
  expect(r.error).toContain("needs a simulator");
});

test("the app is started as run says, an agent performs every scenario in it, and it is stopped", async () => {
  const dir = tempProject("areas");
  withCheckout(dir);
  const port = freePort();
  writeFileSync(join(dir, "server.ts"), `Bun.serve({ port: ${port}, fetch: () => ${html("<h1>Receipt</h1>")} });`);
  writeFileSync(join(dir, "ail.config.json"), JSON.stringify({ run: { legacy: { start: "bun server.ts", ready: `http://localhost:${port}` } } }));
  const r = await adopt(load(dir), { models: [agent(dir)] });
  expect(r.error).toBeUndefined();
  expect(r.app).toBe("run.legacy");
  expect(r.results).toEqual([expect.objectContaining({ node: "Checkout", status: "pass" })]);
  // What it saw is the proof: a folder for the scenario, with its README.md.
  const shots = join(dir, "a", "checkout", "shots");
  expect(readdirSync(join(shots, "01-paying")).sort()).toEqual(["README.md", "final.png"]);
  expect(readFileSync(join(shots, "01-paying", "README.md"), "utf8")).toContain("✅ **Holds.** The receipt is shown.");
  await Bun.sleep(300);
  expect(await fetch(`http://localhost:${port}`).then(() => "up", () => "down")).toBe("down");
}, 60_000);

test("a scenario the agent can't perform without guessing is a question for the spec", async () => {
  const dir = tempProject("areas");
  withCheckout(dir);
  const port = freePort();
  writeFileSync(join(dir, "server.ts"), `Bun.serve({ port: ${port}, fetch: () => ${html("<p>Nothing to buy</p>")} });`);
  writeFileSync(join(dir, "ail.config.json"), JSON.stringify({ run: { legacy: { start: "bun server.ts", ready: `http://localhost:${port}` } } }));
  const models = [`mock:${mockFile(dir, { "Checkout#perform": ['{"do": "stop", "question": "Where does the app take payment?"}'] })}`];
  const r = await adopt(load(dir), { models });
  expect(r.ok).toBe(false);
  expect(r.results).toEqual([expect.objectContaining({ node: "Checkout", status: "stopped", detail: expect.stringContaining("Where does the app take payment?") })]);
}, 60_000);

test("adopting suggests the .gitattributes lines that keep generated code and screenshots out of PR diffs, until they are there", async () => {
  const { reviewAttributes } = await import("../src/adopt.ts");
  const dir = tempProject("areas");
  Bun.spawnSync(["git", "init", "-q"], { cwd: dir });
  const p = load(dir);
  // Not the README.md of each scenario: it isn't marked yet, so that line is in place already.
  expect(reviewAttributes(p).missing).toEqual(["src/gen/** linguist-generated=true", "ail.lock.json linguist-generated=true", "**/shots/** linguist-generated=true"]);
  writeFileSync(join(dir, ".gitattributes"), "src/gen/** linguist-generated=true\nail.lock.json   linguist-generated=true\n**/shots/** linguist-generated=true\n");
  expect(reviewAttributes(load(dir)).missing).toEqual(["**/shots/**/README.md -linguist-generated"]);
  writeFileSync(join(dir, ".gitattributes"), "src/gen/** linguist-generated=true\nail.lock.json   linguist-generated=true\n**/shots/** linguist-generated=true\n**/shots/**/README.md -linguist-generated\n");
  expect(reviewAttributes(load(dir)).missing).toEqual([]);
  const r = await adopt(load(dir), { suggestReview: true });
  expect(r.review?.missing).toEqual([]);
});

test("adopting records the existing app as the build, and as the app every build has the agent perform in", async () => {
  const { plan } = await import("../src/plan.ts");
  const { verifyProject } = await import("../src/verify.ts");
  const dir = tempProject("areas");
  withCheckout(dir);
  const port = freePort();
  writeFileSync(join(dir, "server.ts"), `Bun.serve({ port: ${port}, fetch: () => ${html("<h1>Receipt</h1>")} });`);
  writeFileSync(join(dir, "ail.config.json"), JSON.stringify({ run: { legacy: { start: "bun server.ts", ready: `http://localhost:${port}` } } }));
  let p = load(dir);
  expect(plan(p).some((e) => e.status !== "fresh")).toBe(true); // nothing built yet
  const r = await adopt(p, { record: true, models: [agent(dir)] });
  expect(r.ok).toBe(true);
  expect(r.recorded!.length).toBeGreaterThan(0);
  p = load(dir);
  // the existing app is the build: nothing to rebuild, and nothing fails for lack of generated code
  expect(plan(p).filter((e) => e.status !== "fresh")).toEqual([]);
  expect(r.runApp).toBe(true);
  expect(JSON.parse(readFileSync(join(dir, "ail.config.json"), "utf8")).run.app).toEqual(p.config.run!.legacy);
  expect(verifyProject(p, undefined, new Map([["Checkout", { kind: "tests", ok: true, severity: "error", detail: "" }]])).ok).toBe(true);
  const { build } = await import("../src/build.ts");
  const built = await build(p, { models: [agent(dir)], look: false });
  expect(built.check?.verify.results.find((x) => x.node === "Checkout")?.ok).toBe(true);
  expect(built.ok).toBe(true);
  // a spec change after adopting makes that node, and the nodes using its contract, due for building
  const f = join(dir, p.nodes.get("Price")!.file);
  writeFileSync(f, readFileSync(f, "utf8").replace("price(1999) => 19", "price(1999) => 19\n      price(0) => 0"));
  expect(plan(load(dir)).filter((e) => e.status !== "fresh").map((e) => e.node).sort()).toEqual(["AreaA", "AreaB", "Price"]);
  // adopting it again by name records only that node, even with no scenario of its own for an agent to perform
  const again = await adopt(load(dir), { names: ["Price"], record: true, models: [agent(dir)] });
  expect(again.ok).toBe(true);
  expect(again.recorded).toEqual(["Price"]);
  expect(plan(load(dir)).filter((e) => e.status !== "fresh").map((e) => e.node).sort()).toEqual(["AreaA", "AreaB"]);
}, 60_000);

test("the app's services start first, seed data goes in through the app's API before the agent opens it, and everything stops afterwards", async () => {
  const dir = tempProject("areas");
  withCheckout(dir, CHECKOUT("an order is listed", "the seeded order is shown"));
  const api = freePort();
  let web = freePort();
  while (web === api) web = freePort();
  // A backend that keeps orders in memory, and an app that only talks to it; it notes each page it served.
  writeFileSync(join(dir, "backend.ts"), `const orders: string[] = [];
Bun.serve({ port: ${api}, async fetch(req) {
  if (req.method === "POST") { orders.push(await req.text()); return new Response("ok"); }
  return Response.json(orders);
} });`);
  writeFileSync(join(dir, "app.ts"), `import { appendFileSync } from "node:fs";
Bun.serve({ port: ${web}, async fetch(req) {
  const backend = process.env.BACKEND_URL!;
  if (req.method === "POST") return fetch(backend, { method: "POST", body: await req.text() });
  const list = (await (await fetch(backend)).json()).join(",");
  appendFileSync("served.txt", list + "\\n");
  return new Response("<!doctype html><ul><li>" + list + "</li></ul>", { headers: { "content-type": "text/html" } });
} });`);
  // Seed through the app's own API, never the backend's storage.
  writeFileSync(join(dir, "seed.ts"), `await fetch(process.env.AIL_APP_URL!, { method: "POST", body: "order-1" });`);
  writeFileSync(join(dir, "ail.config.json"), JSON.stringify({ run: { legacy: {
    services: { backend: { start: "bun backend.ts", ready: `http://localhost:${api}`, env: { BACKEND_URL: `http://localhost:${api}` } } },
    start: "bun app.ts", ready: `http://localhost:${web}`, env: { AIL_APP_URL: `http://localhost:${web}` },
    seed: "bun seed.ts",
  } } }));
  const r = await adopt(load(dir), { models: [agent(dir, "order-1 is listed.")] });
  expect(r.error).toBeUndefined();
  expect(r.results.find((x) => x.node === "Checkout")!.status).toBe("pass");
  // The page the agent opened already listed the seeded order.
  expect(readFileSync(join(dir, "served.txt"), "utf8").trim().split("\n").at(-1)).toBe("order-1");
  await Bun.sleep(300);
  const down = (port: number) => fetch(`http://localhost:${port}`).then(() => "up", () => "down");
  expect([await down(web), await down(api)]).toEqual(["down", "down"]);
}, 60_000);

test("a failing seed stops everything and says why", async () => {
  const dir = tempProject("areas");
  withCheckout(dir);
  const port = freePort();
  writeFileSync(join(dir, "app.ts"), `Bun.serve({ port: ${port}, fetch: () => new Response("x") });`);
  writeFileSync(join(dir, "ail.config.json"), JSON.stringify({ run: { legacy: { start: "bun app.ts", ready: `http://localhost:${port}`, seed: "echo 'POST /orders: 422 invalid' >&2; exit 3" } } }));
  const r = await adopt(load(dir), { models: [agent(dir)] });
  expect(r.error).toContain("seeding the app failed (3)");
  expect(r.error).toContain("422 invalid");
  await Bun.sleep(300);
  expect(await fetch(`http://localhost:${port}`).then(() => "up", () => "down")).toBe("down");
}, 60_000);

test("a build with no model can't have an agent verify a flow: it fails, and says why", async () => {
  const { build } = await import("../src/build.ts");
  const dir = tempProject("areas");
  withCheckout(dir);
  writeFileSync(join(dir, "ail.config.json"), JSON.stringify({ run: { app: { start: "true" } } }));
  // Built already (here, by the app as it is), so only the verifying is left to do.
  const { recordAdopted } = await import("../src/adopt.ts");
  recordAdopted(load(dir));
  const r = await build(load(dir), { models: ["openai:none"], look: false });
  expect(r.ok).toBe(false);
  const checkout = r.check?.verify.results.find((x) => x.node === "Checkout");
  expect(checkout?.ok).toBe(false);
  expect(checkout?.checks.find((c) => c.kind === "tests")?.detail).toMatch(/model/);
});

test("an app that is already answering before it is started is not the one being checked: adopting stops and says so", async () => {
  const dir = tempProject("areas");
  withCheckout(dir);
  const port = freePort();
  const other = Bun.serve({ port, fetch: () => new Response("another app") });
  try {
    writeFileSync(join(dir, "server.ts"), `Bun.serve({ port: ${port}, fetch: () => new Response("receipt") });`);
    writeFileSync(join(dir, "ail.config.json"), JSON.stringify({ run: { legacy: { start: "bun server.ts", ready: `http://localhost:${port}` } } }));
    const r = await adopt(load(dir), { models: [agent(dir)] });
    expect(r.error).toContain(`something already answers at http://localhost:${port}`);
  } finally {
    other.stop(true);
  }
});
