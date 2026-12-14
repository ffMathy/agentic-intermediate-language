// MCP server (JSON-RPC 2.0 over newline-delimited stdio) for the agent
// plugins (Claude Code, Cursor, GitHub Copilot). Three tools: look at the spec (ail_show), build it (ail_build, the
// same build as the CLI), and check a running app against it (ail_adopt). No SDK dependency on purpose.
import { adopt, formatAdopt } from "./adopt.ts";
import { build } from "./build.ts";
import { loadProject, type Project } from "./project.ts";
import { show } from "./show.ts";

type Json = Record<string, unknown>;
type ToolResult = { text: string; isError?: boolean };
interface Tool { name: string; description: string; inputSchema: Json; run: (p: Project, args: Json, progress: (message: string) => void) => ToolResult | Promise<ToolResult> }

const str = { type: "string" };
const obj = (properties: Json, required: string[] = []) => ({ type: "object", properties, required, additionalProperties: false });

export const TOOLS: Tool[] = [
  {
    name: "ail_show",
    description: 'Look at the AIL spec. target: "" for the tree with each node\'s build status, a node name for its source and who uses it, "changes" (optional since: git ref) for a review of what changed, "map" (optional since: git ref) for the nodes that changed as a section for a pull request\'s description (a graph and a table of where each changed node sits in the tree, what it uses, who uses it and how far a contract change reaches, each node linked to its file at the pushed commit), or "checks" for the last build\'s checks as a section for a pull request\'s description (one collapsible section per check with screens or a failure, each test with ✅ or ❌ and the screen it ended on as an image; one line for the checks that passed without screens), between markers that say where it goes; with links: true (when the host refuses the description as too long or with too many links or images), each scenario is one line linking its README.md, which holds its steps, screens and failure. Put either in the description exactly as returned, every image included: never shorten or summarize it. Or target "pr" with pr: the pull request\'s number, which writes both into its description itself (the map of what changed since since, else origin/main), the shortest form of the checks when it would be too long, and reads it back; it refuses while the sections say something is off (not pushed, screenshots not committed).',
    inputSchema: obj({ target: str, since: str, links: { type: "boolean" }, pr: { type: "number" } }),
    run: (p, a) => ({ text: show(p, (a.target as string) ?? "", { since: a.since as string | undefined, links: a.links === true, pr: a.pr as number | undefined }) }),
  },
  {
    name: "ail_build",
    description: "Build the project, exactly like `ail build`: compile every node that changed (each with only its own slice of the spec, through the login of the agent's CLI (Claude Code, Cursor or Copilot) unless the project names other models), then check: the spec is sound and the code is built from it (always, in full), and the checks of every node that changed since its checks last passed (its spec, code or checks, a node it uses, the hand-written code its sources names, or a file no one node owns) pass. A node with a look, a flow or the root has no test code: an agent performs its scenarios in the app run.app starts, saving a screenshot of every step beside its spec, and a model compares the screens with its look; a node the agent finds wrong is rebuilt with what it found, and performed again. Each pass is recorded in ail.lock.json, so nothing unchanged runs again: commit the lock. `force` runs every check. A check that had to run and can't fails the build: never report it as passing. With nothing to compile it only checks. Can take minutes. Reports STOP questions the spec must answer. since (a git ref, e.g. origin/main): run only the checks of the nodes what changed since then affects, and the nodes that use them, as for a pull request.",
    inputSchema: obj({ nodes: { type: "array", items: str }, force: { type: "boolean" }, since: str }),
    run: async (p, a, progress) => {
      const r = await build(p, { names: (a.nodes as string[]) ?? [], force: a.force === true, since: a.since as string | undefined, log: progress });
      return { text: r.text, isError: !r.ok };
    },
  },
  {
    name: "ail_adopt",
    description: "Does the app behave as the spec says? Starts the app as ail.config.json's `run` says (`app`: which entry; default run.legacy while adopting an existing app, else run.app; when it doesn't say, a model works it out from the project and it is saved there), has an agent perform the scenarios of every node with a look, every flow and the root in it, in a browser for a web app or on an X display for a desktop app, saving a screenshot of every step beside each spec, and stops it. No test code is written for them. Use it while bringing an existing app under AIL, to prove the spec describes it; once all hold, every node is recorded as built by that app. Can take minutes.",
    inputSchema: obj({ app: str, nodes: { type: "array", items: str } }),
    run: async (p, a, progress) => {
      const r = await adopt(p, { app: a.app as string | undefined, names: (a.nodes as string[]) ?? [], log: progress, suggestReview: true, record: true }); return { text: formatAdopt(r), isError: !r.ok }; },
  },
];

export async function handle(msg: Json, root?: string, notify: (msg: Json) => void = () => {}): Promise<Json | null> {
  const id = msg.id as number | string | undefined;
  const method = msg.method as string;
  const reply = (result: Json) => ({ jsonrpc: "2.0", id, result });
  if (id === undefined) return null;
  switch (method) {
    case "initialize":
      return reply({
        protocolVersion: (msg.params as Json)?.protocolVersion ?? "2025-06-18",
        capabilities: { tools: {} },
        serverInfo: { name: "ail", version: "0.2.0" },
        instructions: "Tools for the Agentic Intermediate Language. The *.ail.md files are the source of truth; generated code is written only by ail_build.",
      });
    case "ping": return reply({});
    case "tools/list": return reply({ tools: TOOLS.map(({ run: _r, ...t }) => t) });
    case "tools/call": {
      const params = msg.params as { name: string; arguments?: Json; _meta?: { progressToken?: string | number } };
      const token = params._meta?.progressToken;
      let step = 0;
      const progress = (message: string) => { if (token !== undefined) notify({ jsonrpc: "2.0", method: "notifications/progress", params: { progressToken: token, progress: ++step, message } }); };
      const tool = TOOLS.find((t) => t.name === params.name);
      if (!tool) return { jsonrpc: "2.0", id, error: { code: -32602, message: `unknown tool ${params.name}` } };
      try {
        const r = await tool.run(loadProject(root), params.arguments ?? {}, progress);
        return reply({ content: [{ type: "text", text: r.text }], isError: r.isError ?? false });
      } catch (e) {
        return reply({ content: [{ type: "text", text: (e as Error).message }], isError: true });
      }
    }
    default:
      return { jsonrpc: "2.0", id, error: { code: -32601, message: `method not found: ${method}` } };
  }
}

export async function serve(root?: string) {
  const decoder = new TextDecoder();
  let buf = "";
  for await (const chunk of Bun.stdin.stream()) {
    buf += decoder.decode(chunk, { stream: true });
    let nl: number;
    while ((nl = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line) continue;
      let msg: Json;
      try { msg = JSON.parse(line); } catch { process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "parse error" } }) + "\n"); continue; }
      const out = await handle(msg, root, (n) => process.stdout.write(JSON.stringify(n) + "\n"));
      if (out) process.stdout.write(JSON.stringify(out) + "\n");
    }
  }
}

if (import.meta.main) await serve(process.argv[2]);
