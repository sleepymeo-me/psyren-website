// Serves the built site at its GitHub Pages project path.
const http = require("http");
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "site");
const prefix = "/psyren-website";
const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".woff": "font/woff", ".txt": "text/plain", ".xml": "application/xml", ".svg": "image/svg+xml" };
http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (!p.startsWith(prefix)) { res.writeHead(404); res.end(); return; }
  const rel = p.slice(prefix.length).replace(/^\/+/, "");
  let file = path.join(root, rel);
  if (rel === "" || rel.endsWith("/")) file = path.join(file, "index.html");
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end(fs.readFileSync(path.join(root, "404.html")));
    return;
  }
  res.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}).listen(4200, "0.0.0.0", () => console.log("qa server on 4200"));
