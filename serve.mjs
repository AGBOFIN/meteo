// Mini serveur de dev utilisant esbuild-wasm (contourne Smart App Control
// qui bloque les binaires natifs .node/.exe non signés de Vite/esbuild).
import http from "node:http";
import { build } from "esbuild-wasm";
import { readFile } from "node:fs/promises";
import path from "node:path";

const result = await build({
  entryPoints: ["src/main.jsx"],
  bundle: true,
  format: "esm",
  platform: "browser",
  write: false,
  outdir: "dist-dev",
  jsx: "automatic",
  jsxImportSource: "react",
  loader: { ".css": "css" },
  logLevel: "warning",
});

const files = new Map();
for (const f of result.outputFiles) {
  files.set("/" + path.basename(f.path), f.contents);
}

let html = await readFile("index.html", "utf8");
html = html
  .replace('<script type="module" src="/src/main.jsx"></script>',
    '<link rel="stylesheet" href="/main.css" />\n    <script type="module" src="/main.js"></script>');

const types = { ".js": "text/javascript", ".css": "text/css" };

http.createServer((req, res) => {
  const url = req.url.split("?")[0];
  if (url === "/" || url === "/index.html") {
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    return res.end(html);
  }
  const body = files.get(url);
  if (body) {
    res.writeHead(200, { "content-type": types[path.extname(url)] || "application/octet-stream" });
    return res.end(body);
  }
  res.writeHead(404);
  res.end("not found");
}).listen(5173, () => console.log("http://localhost:5173"));
