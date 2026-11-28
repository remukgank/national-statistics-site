// Serves the AngkaNusa site (app/) for local testing:
//   node serve.ts [--port 8080]
// Then open http://localhost:8080 in a browser.

import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "app");
const portFlag = process.argv.indexOf("--port");
const port = portFlag === -1 ? 8080 : Number(process.argv[portFlag + 1]) || 8080;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

const server = createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
  const candidate = resolve(join(root, path === "/" ? "index.html" : path));
  if (!candidate.startsWith(root + sep) && candidate !== root) {
    response.writeHead(403, { "content-type": "text/plain" });
    response.end("forbidden");
    return;
  }
  if (!existsSync(candidate) || !statSync(candidate).isFile()) {
    response.writeHead(404, { "content-type": "text/plain" });
    response.end("not found");
    return;
  }
  response.writeHead(200, { "content-type": MIME[extname(candidate)] ?? "application/octet-stream" });
  response.end(readFileSync(candidate));
});

server.listen(port, () => {
  console.log(`AngkaNusa serving ${root} at http://localhost:${port}`);
});
