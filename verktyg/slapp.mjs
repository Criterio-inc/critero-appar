// Släpper en ny version av en Mac-app på GitHub och för in den på appar.critero.se.
//
//   node verktyg/slapp.mjs <slug> <dmg> <version>   skapar releasen v<version> med dmg:n och uppdaterar sajten
//   node verktyg/slapp.mjs <slug>                   för in den senaste releasen som redan finns på GitHub
//   node verktyg/slapp.mjs <slug> --bara-webb       bygger bara om spelets webbversion på criteroconsulting.se/spel
//
// Flaggor:
//   --ja          fråga inte innan releasen skapas (bara när Pär redan har sagt ja till versionen)
//   --text <fil>  releasetext i Markdown (annars en kort standardtext)
//   --torr        visa vad som skulle hända, utan att ändra något
//   --utan-webb   bygg inte om webbversionen
//
// Har appen en webbversion ("webb": "https://www.criteroconsulting.se/spel/<namn>/" i lankar) byggs den om
// efter släppet med criteroconsulting-webb/verktyg/spel.mjs, från spelets main som den ligger på GitHub.
// Pärs ja till versionen gäller då både releasen och webbversionen. Går webbsteget fel är releasen ändå klar.
//
// Appen måste ha "release": { "repo": "Criterio-inc/<repo>", "fil": "<Filnamn>" } i appar/<slug>.json
// (eller saljappar/). Repot måste vara publikt, annars kan ingen ladda ned filen.
// Sajten får versionen och nedladdningslänken genom att json-filen ändras, committas och pushas;
// pushen får Vercel att bygga om. Inga hemligheter behövs utöver din vanliga gh-inloggning.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync, statSync, mkdtempSync, copyFileSync, rmSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import os from "node:os";
import path from "node:path";

const ROT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const args = process.argv.slice(2);
const flagga = (n) => args.includes(n);
let textFil = null;
const pos = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--text") { textFil = args[++i]; continue; }
  if (!args[i].startsWith("--")) pos.push(args[i]);
}
const [slug, dmg, version] = pos;
const ja = flagga("--ja");
const torr = flagga("--torr");
const utanWebb = flagga("--utan-webb");
const baraWebb = flagga("--bara-webb");
const WEBBREPO = path.join(os.homedir(), "Projects", "criteroconsulting-webb");

function fel(t) { console.error(`FEL: ${t}`); process.exit(1); }
function kor(cmd, argv, opt = {}) { return execFileSync(cmd, argv, { encoding: "utf8", cwd: ROT, ...opt }).trim(); }
function gh(...argv) { return kor("gh", argv); }

if (!slug) fel("Ange appens slug, t.ex. node verktyg/slapp.mjs toytorque ~/Desktop/ToyTorque-1.1.0.dmg 1.1.0");
const jsonFil = ["appar", "saljappar"].map((m) => path.join(ROT, m, `${slug}.json`)).find(existsSync);
if (!jsonFil) fel(`Hittar ingen appar/${slug}.json eller saljappar/${slug}.json`);
const app = JSON.parse(readFileSync(jsonFil, "utf8"));
const rel = app.release;
if (!rel?.repo) fel(`${path.relative(ROT, jsonFil)} saknar "release": { "repo": "Criterio-inc/<repo>", "fil": "<Filnamn>" }`);

// Spelets webbversion på criteroconsulting.se/spel/<namn>/, om appen har en.
const webbNamn = app.lankar?.webb?.match(/^https:\/\/www\.criteroconsulting\.se\/spel\/([a-z0-9-]+)\/?$/)?.[1] ?? null;
const webbAdress = webbNamn && `https://www.criteroconsulting.se/spel/${webbNamn}/`;
function byggWebb() {
  console.log(`\nWebbversionen: bygger om ${webbAdress}`);
  try {
    execFileSync("node", [path.join(WEBBREPO, "verktyg", "spel.mjs"), webbNamn], { cwd: WEBBREPO, stdio: "inherit" });
  } catch {
    const klart = baraWebb ? "" : ", men releasen och appar.critero.se är klara";
    console.error(`\nWebbversionen kunde inte byggas${klart}. Rätta felet ovan och kör:\n  node verktyg/slapp.mjs ${slug} --bara-webb`);
    process.exitCode = 1;
  }
}
async function fraga(text) {
  if (ja) return;
  if (!process.stdin.isTTY) fel("Ingen terminal att fråga i. Kör med --ja när Pär redan har sagt ja.");
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const svar = (await rl.question(`\n${text} (j/n) `)).trim().toLowerCase();
  rl.close();
  if (svar !== "j" && svar !== "ja") { console.log("Avbrutet, inget ändrat."); process.exit(0); }
}

if (baraWebb) {
  if (!webbNamn) fel(`${app.namn} har ingen webbversion på criteroconsulting.se/spel (lankar.webb).`);
  if (!existsSync(WEBBREPO)) fel(`Hittar inte ${WEBBREPO}.`);
  if (torr || !ja) console.log(`\nWebbversionen av ${app.namn}: ${webbAdress}`);
  if (torr) { console.log("--torr: inget byggt."); process.exit(0); }
  await fraga("Ladda upp nu? Sidan ändras direkt.");
  byggWebb();
  process.exit();
}
const webbSteg = Boolean(dmg && webbNamn && !utanWebb);
if (webbSteg && !existsSync(WEBBREPO)) fel(`${app.namn} har en webbversion, men ${WEBBREPO} saknas. Kör med --utan-webb.`);

const synlighet = gh("api", `repos/${rel.repo}`, "--jq", ".visibility");
if (synlighet !== "public") fel(`${rel.repo} är ${synlighet}. Från ett privat repo kan ingen ladda ned filen. Släpp till ett publikt repo i stället.`);

// 1. Skapa releasen, om en dmg är angiven.
if (dmg) {
  if (!version || !/^\d+\.\d+(\.\d+)?$/.test(version)) fel("Ange versionen som tredje argument, t.ex. 1.1.0");
  const kalla = path.resolve(dmg.replace(/^~(?=\/)/, os.homedir()));
  if (!existsSync(kalla) || !kalla.endsWith(".dmg")) fel(`Hittar ingen dmg på ${kalla}`);
  try { kor("xcrun", ["stapler", "validate", kalla], { stdio: "pipe" }); }
  catch { fel(`${path.basename(kalla)} är inte notariserad (stapler validate). Kör appens release-skript först.`); }
  const tagg = `v${version}`;
  let finns = true;
  try { kor("gh", ["api", `repos/${rel.repo}/releases/tags/${tagg}`, "--jq", ".id"], { stdio: "pipe" }); } catch { finns = false; }
  if (finns) fel(`Releasen ${tagg} finns redan i ${rel.repo}. Höj versionen, eller kör utan dmg för att bara föra in den på sajten.`);

  const filnamn = `${rel.fil || app.namn}-${version}.dmg`;
  const mb = (statSync(kalla).size / 1e6).toFixed(1);
  console.log(`\nSläpper ${app.namn} ${version}`);
  console.log(`  repo:  https://github.com/${rel.repo} (publikt)`);
  console.log(`  fil:   ${filnamn} (${mb} MB), från ${kalla}`);
  console.log(`  tagg:  ${tagg} på ${rel.repo}s huvudgren som den ligger på GitHub nu`);
  if (webbSteg) console.log(`  webb:  ${webbAdress} byggs om från spelets main`);
  if (torr) { console.log("\n--torr: inget skapat."); process.exit(0); }
  await fraga(webbSteg ? "Släppa nu? Releasen och webbversionen blir publika direkt." : "Släppa nu? Releasen blir publik direkt.");

  const tmp = mkdtempSync(path.join(os.tmpdir(), "slapp-"));
  try {
    const fil = path.join(tmp, filnamn);
    copyFileSync(kalla, fil);
    const text = textFil ? ["--notes-file", path.resolve(textFil)] : ["--notes", `Ny version av ${app.namn}. Ladda ned ${filnamn}, öppna den och dra appen till Program.`];
    gh("release", "create", tagg, fil, "--repo", rel.repo, "--title", `${app.namn} ${version}`, ...text);
  } finally { rmSync(tmp, { recursive: true, force: true }); }
  console.log(`Releasen ${tagg} är skapad.`);
}

// 2. För in den senaste releasen på sajten.
const senaste = JSON.parse(gh("api", `repos/${rel.repo}/releases/latest`));
const dmgar = senaste.assets.filter((a) => a.name.endsWith(".dmg"));
const tillgang = dmgar.find((a) => rel.fil && a.name.startsWith(rel.fil)) || dmgar[0];
if (!tillgang) fel(`Senaste releasen ${senaste.tag_name} i ${rel.repo} har ingen dmg.`);
const nyVersion = senaste.tag_name.replace(/^v/, "");
const lank = tillgang.browser_download_url;

const svarskod = kor("curl", ["-s", "-o", "/dev/null", "-L", "-r", "0-0", "-w", "%{http_code}", lank]);
if (!["200", "206"].includes(svarskod)) fel(`Nedladdningslänken svarar ${svarskod}: ${lank}`);

app.lankar = app.lankar || {};
const fore = JSON.stringify(app);
app.version = nyVersion;
app.lankar.nedladdning = lank;
if (!app.lankar.nedladdningText) app.lankar.nedladdningText = "Ladda ned för Mac";
if (JSON.stringify(app) === fore) {
  console.log(`Sajten visar redan ${app.namn} ${nyVersion}.`);
} else {
  console.log(`\nSajten: ${app.namn} ${nyVersion}, ${tillgang.name}`);
  if (torr) { console.log("--torr: json-filen är inte ändrad."); process.exit(0); }
  writeFileSync(jsonFil, JSON.stringify(app, null, 2) + "\n");
  const relFil = path.relative(ROT, jsonFil);
  kor("git", ["commit", "-q", "-m", `${app.namn} ${nyVersion} på sajten`, "--", relFil]);
  kor("git", ["pull", "-q", "--rebase", "--autostash", "origin", "main"]);
  kor("git", ["push", "-q", "origin", "main"]);
  console.log(`Pushat. Vercel bygger om sajten nu: https://appar.critero.se/${slug}/`);
}

// 3. Webbversionen, när en ny version har släppts.
if (webbSteg) byggWebb();
