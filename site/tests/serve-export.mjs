import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(__dirname, "..");
const outDir = path.join(siteDir, "out");
const repoRoot = path.resolve(siteDir, "..");
const jekyllSiteDir = path.join(repoRoot, "_site");

const PORT = Number(process.env.CHECK_PORT || 4173);
const BASE_PATH = "/is218-portfolio/site";
const ROOT_PATH = "/is218-portfolio";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

function resolveFile(baseDir, relPath) {
  const clean = relPath.replace(/^\/+/, "");
  const candidate = path.resolve(baseDir, clean);
  if (!candidate.startsWith(baseDir)) return null;

  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return candidate;
  }
  const indexHtml = path.join(candidate, "index.html");
  if (fs.existsSync(indexHtml) && fs.statSync(indexHtml).isFile()) {
    return indexHtml;
  }
  const htmlFile = `${candidate}.html`;
  if (fs.existsSync(htmlFile) && fs.statSync(htmlFile).isFile()) {
    return htmlFile;
  }
  return null;
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || "/", `http://127.0.0.1:${PORT}`);
  const pathname = decodeURIComponent(reqUrl.pathname);

  if (pathname === BASE_PATH || pathname.startsWith(`${BASE_PATH}/`)) {
    const rel = pathname.slice(BASE_PATH.length) || "/";
    const filePath = resolveFile(outDir, rel);
    if (filePath) {
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
      fs.createReadStream(filePath).pipe(res);
      return;
    }
    const notFound = path.join(outDir, "404.html");
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    if (fs.existsSync(notFound)) {
      fs.createReadStream(notFound).pipe(res);
    } else {
      res.end("404 Not Found");
    }
    return;
  }

  if (pathname === ROOT_PATH || pathname.startsWith(`${ROOT_PATH}/`)) {
    const rel = pathname.slice(ROOT_PATH.length) || "/";
    if (fs.existsSync(jekyllSiteDir)) {
      const filePath = resolveFile(jekyllSiteDir, rel);
      if (filePath) {
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
        fs.createReadStream(filePath).pipe(res);
        return;
      }
    } else if ((rel === "/" || rel === "/index.html") && fs.existsSync(path.join(repoRoot, "index.md"))) {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end("<!doctype html><html lang='en'><body><h1>Career research site (Jekyll source present)</h1></body></html>");
      return;
    }
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not Found");
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Static export server listening at http://127.0.0.1:${PORT}${BASE_PATH}/`);
});
