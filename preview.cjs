"use strict";

// Optional local static preview. Run with: node .\preview.cjs
const { createServer } = require("node:http");
const { createReadStream } = require("node:fs");
const { realpath, stat } = require("node:fs/promises");
const { resolve, relative, sep, extname } = require("node:path");

const port = Number(process.argv[2] ?? 8000);
const extensions = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".ttf", "font/ttf"],
  [".json", "application/json"],
  [".svg", "image/svg+xml"],
  [".jpg", "image/jpeg"],
  [".png", "image/png"],
  [".xml", "application/xml"],
  [".txt", "text/plain; charset=utf-8"]
]);
const publicFolders = new Set(["css", "js", "data", "img", "fonts", "tarih", "mitoloji",
  "kultur", "destanlar", "sozluk", "sinema", "halk-muzigi", "tarihciler", "kitaplar"]);

function isPublic(file) {
  const parts = file.split(sep);
  if (parts.some(part => !part || part.startsWith(".") || part.includes(".tmp."))) return false;
  if (parts.length > 1) return publicFolders.has(parts[0]) && extensions.has(extname(file));
  return extname(file) === ".html" || file === "robots.txt" || file === "sitemap.xml";
}

async function start() {
  const root = await realpath(__dirname);
  const server = createServer(async (request, response) => {
    if (request.method !== "GET" && request.method !== "HEAD") {
      response.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    try {
      const url = new URL(request.url, "http://localhost");
      const pathname = decodeURIComponent(url.pathname);
      const target = resolve(root, pathname === "/" ? "index.html" : "." + pathname);
      if (!isPublic(relative(root, target))) {
        response.writeHead(404).end();
        return;
      }
      const file = await realpath(target);
      if (!isPublic(relative(root, file)) || !(await stat(file)).isFile()) {
        response.writeHead(404).end();
        return;
      }
      response.writeHead(200, {
        "Content-Type": extensions.get(extname(file)),
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff"
      });
      if (request.method === "HEAD") response.end();
      else createReadStream(file).on("error", () => response.destroy()).pipe(response);
    } catch {
      response.writeHead(404).end();
    }
  });
  server.listen(port, "127.0.0.1", () => console.log("http://127.0.0.1:" + port + "/"));
}

start().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
