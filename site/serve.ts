// Serves the production bundle (`bun run bundle` writes it to dist/), as GitHub Pages serves it: a folder's
// index.html for its path, so /demo/ is the Tic-Tac-Toe demo. `ail build` starts it (run.app in ail.config.json)
// to have an agent perform the site's scenarios in the site as it is published.
import { existsSync, statSync } from "node:fs";
import { join, normalize } from "node:path";

const root = join(import.meta.dir, "dist");
const port = Number(process.env.PORT ?? 4175);
Bun.serve({
  port,
  fetch(req) {
    const path = normalize(decodeURIComponent(new URL(req.url).pathname)).replace(/^(\.\.[/\\])+/, "");
    let file = join(root, path);
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    return existsSync(file) ? new Response(Bun.file(file)) : new Response("Not found", { status: 404 });
  },
});
console.log(`serving dist/ at http://localhost:${port}/`);
