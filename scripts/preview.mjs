import { URL } from "node:url";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
  ".xml": "application/xml",
};
createServer(async (req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  const file = extname(path) ? path : join(path, "index.html");
  try {
    const content = await readFile(join("build/client", file));
    res
      .writeHead(200, {
        "Content-Type": types[extname(file)] ?? "application/octet-stream",
      })
      .end(content);
  } catch {
    const html = await readFile("build/client/404.html");
    res.writeHead(404, { "Content-Type": types[".html"] }).end(html);
  }
}).listen(4173, "127.0.0.1");
