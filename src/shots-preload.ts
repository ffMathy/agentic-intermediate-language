// Preloaded into `bun test` by `ail` when it takes screenshots (never by
// projects themselves). After each test it records what the page showed at
// the end: the body's HTML and any styles added to the head at run time.
// It also records the steps that led there: the screen just before each
// action the test takes on the page (a click, typing, a change, a submit) and
// before each timer fires (time passing, which moves an app on by itself), so
// the proof shows how the test got the app into the state it checks, not only
// where it ended up. Steps that show nothing new are left out.
// Testing Library empties the body after each test, possibly before this
// file's afterEach runs, so the body is also saved just before its top-level
// elements, or their children, are removed. Bun does not expose test names here; `ail` pairs these
// records, in order, with the tests of the run's JUnit report.
import { afterEach, beforeEach } from "bun:test";
import { writeFileSync } from "node:fs";

const out = process.env.AIL_SHOTS_OUT;
type Screen = { html: string; head: string };
type Step = Screen & { action: string };
const shots: (Screen & { steps: Step[] })[] = [];
/** At most this many steps per test: the first one (how the test set the app up), and the last ones before the end. */
const MAX_STEPS = 12;

/** The events a test sends to act on the page, by what a person would call the action. */
const ACTIONS: Record<string, string> = {
  pointerdown: "click", mousedown: "click", pointerup: "click", mouseup: "click", click: "click",
  dblclick: "double-click", contextmenu: "right-click",
  keydown: "type in", keypress: "type in", keyup: "type in", input: "type in", beforeinput: "type in",
  change: "change", submit: "submit", drop: "drop on",
};

if (out) {
  // happy-dom rewrites some inline styles on the way in (`border: none`
  // becomes invalid longhands, `clamp()` is dropped), so keep each element's
  // styles exactly as the page set them, and use those in the screenshot.
  const raw = new WeakMap<Element, Map<string, string>>();
  const kebab = (k: string) => k.startsWith("--") ? k : k.replace(/^(Webkit|Moz|ms)(?=[A-Z])/, (v) => "-" + v.toLowerCase()).replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()).replace(/^css-float$/, "float");
  let owner: { get: () => CSSStyleDeclaration } | null = null;
  for (let proto: object | null = HTMLElement.prototype; proto && !owner; proto = Object.getPrototypeOf(proto)) {
    const d = Object.getOwnPropertyDescriptor(proto, "style");
    if (d?.get) owner = { get: d.get as () => CSSStyleDeclaration };
  }
  const proxies = new WeakMap<Element, CSSStyleDeclaration>();
  if (owner) {
    const realGet = owner.get;
    Object.defineProperty(HTMLElement.prototype, "style", {
      configurable: true,
      get(this: HTMLElement) {
        const real = realGet.call(this);
        let px = proxies.get(this);
        if (px) return px;
        const el = this;
        const record = (k: string, v: unknown) => {
          const m = raw.get(el) ?? new Map<string, string>();
          raw.set(el, m);
          if (v === null || v === undefined || v === "") m.delete(k); else m.set(k, String(v));
        };
        px = new Proxy(real, {
          get(t, k) {
            const v = Reflect.get(t, k, t);
            if (k === "setProperty") return (name: string, value: string, prio?: string) => { record(name, value); return t.setProperty(name, value, prio ?? ""); };
            if (k === "removeProperty") return (name: string) => { record(name, ""); return t.removeProperty(name); };
            return typeof v === "function" ? v.bind(t) : v;
          },
          set(t, k, v) {
            if (typeof k === "string" && k !== "cssText") record(kebab(k), v);
            if (k === "cssText") raw.delete(el);
            return Reflect.set(t, k, v, t);
          },
        });
        proxies.set(this, px);
        return px;
      },
    });
  }
  /** The body's HTML, with each element's styles as the page set them. */
  const bodyHtml = (body: HTMLElement) => {
    const copy = body.cloneNode(true) as HTMLElement;
    const from = body.querySelectorAll("*"), to = copy.querySelectorAll("*");
    from.forEach((el, i) => {
      const m = raw.get(el);
      if (m?.size) to[i]!.setAttribute("style", [...m].map(([k, v]) => `${k}: ${v}`).join("; "));
    });
    return copy.innerHTML;
  };

  let lastFull: Screen | null = null;
  let steps: Step[] = [];
  // Set once the test's screen starts being torn down: later saves would only
  // see what is left over (say, a link the test added outside the component).
  let frozen = false;
  /** What the page shows now, or null when it shows nothing. */
  const screenNow = (): Screen | null => {
    const body = globalThis.document?.body;
    // Unmounting leaves empty containers behind: those are not a screen.
    if (!body || !body.innerHTML.replace(/<div><\/div>/g, "").trim()) return null;
    const head = [...document.head.querySelectorAll("style")].map((s) => s.outerHTML).join("\n");
    return { html: bodyHtml(body), head };
  };
  const save = () => {
    if (frozen) return;
    lastFull = screenNow() ?? lastFull;
  };
  const same = (a: Screen | null | undefined, b: Screen | null | undefined) => !!a && !!b && a.html === b.html && a.head === b.head;

  /** What a person would call the element an action is taken on: its label, else its text. */
  const nameOf = (t: unknown): string => {
    if (!(t instanceof Element)) return "";
    const el = t as HTMLElement & { labels?: NodeListOf<HTMLLabelElement>; placeholder?: string; name?: string };
    const byId = el.getAttribute("aria-labelledby")?.split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? "").join(" ");
    const raw = el.getAttribute("aria-label") || byId || el.labels?.[0]?.textContent || el.getAttribute("title")
      || (el instanceof HTMLSelectElement ? el.selectedOptions?.[0]?.textContent : "") || el.textContent || el.placeholder || el.name || el.tagName.toLowerCase();
    const text = (raw ?? "").replace(/\s+/g, " ").trim();
    return text.length > 40 ? text.slice(0, 39) + "…" : text;
  };

  // An action the test takes: dispatched from outside any other event or timer (the app's own code dispatches
  // from inside one). The screen just before it is a step, unless it is the one the last step already shows.
  let depth = 0;
  const record = (action: string) => {
    if (frozen || depth > 0) return;
    const screen = screenNow();
    if (!screen) return;
    const last = steps.at(-1);
    // The same screen as the last step: nothing happened in between. When that step only saw time pass (a test
    // polling the page), what the test does next on that screen is the step's action.
    if (same(screen, last)) { if (last!.action === "time passes") last!.action = action; return; }
    steps.push({ action, ...screen });
  };
  const step = (e: Event, target: unknown) => {
    const type = e?.type;
    if (!type || !(type in ACTIONS) || frozen || depth > 0) return;
    // A key that types nothing (an arrow, Enter, Escape) is pressed, by its name.
    const key = (e as KeyboardEvent).key;
    const verb = type.startsWith("key") && typeof key === "string" && key.length > 1 ? `press ${key} on` : ACTIONS[type]!;
    const name = nameOf(target);
    record(name ? `${verb} “${name}”` : verb.replace(/ (on|in)$/, ""));
  };

  // Time passing moves an app on by itself (a computer's move, a message that goes away): the screen just before
  // each timer fires is a step too. Timers that change nothing (a test polling the page) add none, since the
  // screen is the one the last step shows.
  for (const key of ["setTimeout", "setInterval"] as const) {
    const real = globalThis[key] as (fn: unknown, ms?: number, ...args: unknown[]) => unknown;
    const wrapped = function (this: unknown, fn: unknown, ms?: number, ...args: unknown[]) {
      if (typeof fn !== "function") return real.call(this, fn, ms, ...args);
      return real.call(this, function (this: unknown, ...a: unknown[]) {
        record("time passes");
        depth++;
        try { return (fn as (...x: unknown[]) => unknown).apply(this, a); } finally { depth--; }
      }, ms, ...args);
    };
    Object.assign(wrapped, real);
    (globalThis as Record<string, unknown>)[key] = wrapped;
  }
  // happy-dom defines dispatchEvent on its own EventTarget (not always the global one) and again on element
  // classes that handle some events themselves (buttons, inputs, forms): wrap every prototype that has its own.
  const protos = new Set<object>();
  const withChain = (proto: object | null | undefined) => { for (let q = proto; q && q !== Object.prototype; q = Object.getPrototypeOf(q)) protos.add(q); };
  withChain(Node.prototype);
  for (const key of Object.getOwnPropertyNames(globalThis)) {
    const C = (globalThis as Record<string, unknown>)[key];
    if (typeof C === "function" && /^[A-Z]/.test(key) && C.prototype && typeof C.prototype === "object") withChain(C.prototype);
  }
  for (const proto of protos as Set<{ dispatchEvent?: (e: Event) => boolean }>) {
    if (!Object.prototype.hasOwnProperty.call(proto, "dispatchEvent") || typeof proto.dispatchEvent !== "function") continue;
    const dispatch = proto.dispatchEvent!;
    proto.dispatchEvent = function (this: EventTarget, e: Event): boolean {
      step(e, this);
      depth++;
      try { return dispatch.call(this, e); } finally { depth--; }
    };
  }
  const teardown = () => { save(); frozen = true; };

  // React roots: Testing Library's cleanup unmounts them. Save just before.
  try {
    const client = require(require.resolve("react-dom/client", { paths: [process.cwd()] }));
    const createRoot = client.createRoot;
    client.createRoot = (...args: unknown[]) => {
      const root = createRoot(...args);
      const unmount = root.unmount.bind(root);
      root.unmount = () => { teardown(); return unmount(); };
      return root;
    };
  } catch { /* not a React project: the DOM hooks below still apply */ }

  // Any other way of clearing the page: save before the body's top-level
  // elements, or their children, are removed.
  const removeChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (this === document.body || this.parentNode === document.body) save();
    return removeChild.call(this, child) as T;
  };
  const remove = Element.prototype.remove;
  Element.prototype.remove = function (this: Element) {
    if (this.parentNode === document.body || this.parentNode?.parentNode === document.body) save();
    remove.call(this);
  };
  beforeEach(() => { lastFull = null; frozen = false; steps = []; depth = 0; });
  afterEach(() => {
    save(); // when this runs before Testing Library's cleanup, the body is still all there
    const end = lastFull ?? { html: "", head: "" };
    // The last actions may have changed nothing on screen (a taken square can't be picked): the final screen shows that.
    while (steps.length && same(steps.at(-1), end)) steps.pop();
    if (steps.length > MAX_STEPS) steps = [steps[0]!, ...steps.slice(-(MAX_STEPS - 1))];
    shots.push({ ...end, steps });
    writeFileSync(out, JSON.stringify(shots)); // bun test emits no exit event, so write as we go
  });
}
