// Lokal dev-server: bygger om när något i appar/, bilder/, src/ eller verktyg/ ändras
// och serverar dist/ på http://localhost:4330 (PORT kan ändras).
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { watch, existsSync } from "node:fs";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROT, "dist");
const PORT = Number(process.env.PORT || 4330);
const TYPER = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".ico": "image/x-icon",
  ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".mp4": "video/mp4",
};

const bygg = () => new Promise((klar) => {
  const p = spawn(process.execPath, [path.join(ROT, "verktyg/bygg.mjs")], { stdio: "inherit", env: { ...process.env, UTKAST: "1" } });
  p.on("exit", klar);
});
let bygger = bygg();
let timer;
const byggOm = () => {
  clearTimeout(timer);
  timer = setTimeout(() => { bygger = bygger.then(bygg); }, 120);
};
for (const d of ["appar", "saljappar", "saljsidor", "bilder", "webbspel", "src", "verktyg", "utkast"]) if (existsSync(path.join(ROT, d))) watch(path.join(ROT, d), { recursive: true }, byggOm);

http.createServer(async (req, res) => {
  await bygger;
  const url = new URL(req.url, "http://localhost");
  let fil = path.join(DIST, url.pathname === "/" ? "/startsida/" : decodeURIComponent(url.pathname));
  if (!fil.startsWith(DIST)) { res.writeHead(400); return res.end(); }
  try {
    if ((await stat(fil)).isDirectory()) fil = path.join(fil, "index.html");
    // Läs filen innan svaret börjar, så att en fil som försvinner mitt i en ombyggnad ger 404 i stället för en krasch.
    const innehall = await readFile(fil);
    res.writeHead(200, { "content-type": TYPER[path.extname(fil)] || "application/octet-stream", "cache-control": "no-store" });
    res.end(innehall);
  } catch {
    res.writeHead(404, { "content-type": TYPER[".html"] });
    res.end(await readFile(path.join(DIST, "404.html")).catch(() => "404"));
  }
}).listen(PORT, () => console.log(`appar.critero.se lokalt: http://localhost:${PORT}`));
