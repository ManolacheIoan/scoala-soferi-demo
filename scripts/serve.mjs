// Server static pentru testarea exportului (servește out/, gzip + 404.html, ca GitHub Pages).
// Folosire: node scripts/serve.mjs [port] [prefix]   ex. node scripts/serve.mjs 4512 /scoala-soferi-demo
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
const port = Number(process.argv[2] ?? 4512), prefix = process.argv[3] ?? "";
const root = path.resolve("out");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".xml": "application/xml", ".txt": "text/plain", ".woff2": "font/woff2", ".json": "application/json" };
const zip = new Set([".html", ".js", ".css", ".svg", ".xml", ".txt", ".json"]);
http.createServer((req, res) => {
  let u = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (prefix && u.startsWith(prefix)) u = u.slice(prefix.length) || "/";
  let f = path.join(root, u), code = 200;
  if (!f.startsWith(root)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { f = path.join(root, "404.html"); code = 404; }
  const ext = path.extname(f), gz = zip.has(ext) && /gzip/.test(req.headers["accept-encoding"] ?? "");
  res.writeHead(code, { "Content-Type": types[ext] ?? "application/octet-stream", "Cache-Control": "max-age=600", ...(gz ? { "Content-Encoding": "gzip" } : {}) });
  const s = fs.createReadStream(f); (gz ? s.pipe(zlib.createGzip()) : s).pipe(res);
}).listen(port, () => console.log(`http://localhost:${port}${prefix}/`));
