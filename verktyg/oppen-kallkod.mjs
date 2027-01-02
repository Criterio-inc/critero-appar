#!/usr/bin/env node
// Gör den öppna kopian av en app på GitHub: Criterio-inc/<repo>-open (eller <oppet>-open).
//
// Arbetsrepot är fortfarande privat. Den öppna kopian får bara arbetsrepots senaste commit
// (HEAD), utan historik, med Critero Consulting AB som författare. Den får också MIT-licensen
// i oppen-kallkod/LICENSE och tilläggen i oppen-kallkod/<slug>/:
//   README.md          ersätter appens README (för appar som saknar en)
//   README-tillagg.md  läggs sist i appens README
//   filer/             kopieras in som de är (t.ex. licenstexter för typsnitt)
// I APPAR kan en app också ha:
//   oppet       det öppna repots namn före "-open", när det ska skilja sig från arbetsrepots
//   bara        sökvägar som får följa med; allt annat i arbetsrepot stannar där (git-mönster, * går bra)
//   utan        sökvägar som stryks; * matchar inom en mapp och ** över mappar
//   byt         textersättningar i enskilda filer, { fil, fran (reguljärt uttryck), till }
//   tredjepart  filer med andras licenstexter, där andras e-postadresser får stå kvar
//
//   node verktyg/oppen-kallkod.mjs <slug>              bygger kopian i .oppen-kallkod/<slug> för granskning
//   node verktyg/oppen-kallkod.mjs <slug> --publicera  skapar repot första gången, annars pushar en ny version,
//                                                      och sätter kallkod i appar/<slug>.json
//
// Ändringar som inte är commitade i arbetsrepot följer inte med.

import { execSync, execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, rmSync, mkdirSync, cpSync, readdirSync, statSync, appendFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const ROT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ORG = "Criterio-inc";
const FORFATTARE = { namn: "Critero Consulting AB", epost: "219291668+Criterio-inc@users.noreply.github.com" };

// Arbetsrepot i ~/Projects och det som aldrig ska med i den öppna kopian.
const APPAR = {
  gomman: { repo: "gomman" },
  hyllan: { repo: "hyllan" },
  "walk-and-talk": { repo: "walk-and-talk", utan: ["DerivedData-arkiv"] },
  snosvangen: { repo: "snosvangen" },
  smalandsby: { repo: "smalandsby" },
  vidvinge: { repo: "vida" }, // hette Vida till 2026-12-23, repona behåller namnet
  slidestage: { repo: "slidestage" },
  glimt: { repo: "glimt" },
  // Bygger på Anders Bjarbys musikquiz under CC BY 4.0: hans licens och namn följer med, ingen MIT.
  "latlistan-light": { repo: "latlistan-light", licens: "CC-BY-4.0" },
  saecula: {
    repo: "saecula",
    // Arbetsrapporter och fasplaner från bygget, och musiken, som är gjord på Sunos gratisplan och inte får delas under MIT.
    utan: ["AGENTS.md", "KVARSTAENDE_PLAN.md", "*_VERIFICATION.md", "docs", "public/audio/music-*.m4a"],
    byt: [
      { fil: "CREDITS.md", fran: "från den lokala filen `[^`]*`", till: "som en lokal fil" },
      { fil: "CREDITS.md", fran: "konto [^,]+, ", till: "" },
      { fil: "CREDITS.md", fran: " Suno-sidor: [^\\n]*?\\)\\.", till: " Styckena följer inte med i den öppna koden." },
      { fil: "CREDITS.md", fran: "Ingen licens för projektets egen kod har valts i denna fas\\.", till: "Projektets egen kod delas under MIT-licensen i LICENSE." },
    ],
    tredjepart: ["public/THIRD_PARTY_NOTICES.txt"],
  },
  // webb.sh lägger bygget på den här sajten och använder ett verktyg som bara finns på Pärs dator.
  straffrundan: { repo: "skidskytte", oppet: "straffrundan", utan: ["scripts/webb.sh"] },
  klartecken: {
    repo: "ssg",
    oppet: "ssg-klartecken",
    // Bara webbversionen. Mac-spelet i samma repo är inte släppt, och dess röster, modeller och uppdrag får inte följa med.
    // Skuggarna är de som webb/src/bild/skugg.js läser in. Tillkommer det en där ska den in här också.
    bara: ["package.json", "package-lock.json", "webb", "tools/webb/*.mjs", "tools/grepp/karna.mjs", "spel/skuggare/brus.gdshaderinc",
      ...["klippa", "vatten", "terrazzo", "gallerigolv", "isyta", "billack", "lykta", "galler", "berg", "parklampa", "ljuskagla", "kubbild",
        "datorskarm", "bilglas", "stad", "kvarter", "ambulans", "faner", "undertak", "stationsbild", "matchbild", "galleriabild", "parkbild"].map((s) => `spel/skuggare/${s}.gdshader`)],
    // Musiken är gjord med Suno och kan inte delas under MIT. Spelet går utan den.
    utan: ["webb/public/l/musik.mp3", "webb/public/l/lugn.mp3", "webb/public/l/strid.mp3"],
    byt: [
      { fil: "webb/index.html", fran: " Musik: Cold Watch, Quiet Corridor och Contact, gjorda med Suno\\.", till: "" },
      { fil: "webb/src/ljud.js", fran: "const a = await \\(await fetch\\('\\./l/musik\\.mp3'\\)\\)\\.arrayBuffer\\(\\);", till: "const s = await fetch('./l/musik.mp3'); if (!/audio/.test(s.headers.get('content-type') ?? '')) return; const a = await s.arrayBuffer();" },
      { fil: "webb/src/ljud.js", fran: "this\\.ton = null; if \\(!l\\) return;", till: "this.ton = null; if (!l || !/audio/.test((await fetch(`./l/${l[0][0]}.mp3`)).headers.get('content-type') ?? '')) return;" },
      { fil: "tools/webb/live.mjs", fran: " koll\\('stridsmusiken är igång'.*?await e\\('S\\.ljud\\.ton'\\)\\);", till: "" },
      { fil: "tools/webb/live.mjs", fran: " koll\\('musiken är igång'.*?toFixed\\(2\\)'\\)\\);", till: "" },
      // Kommandona som hör till Mac-spelet och stilproven
      { fil: "package.json", fran: '"dev": "vite --port 5200[\\s\\S]*?"figurer": "[^"]*",', till: '"dev": "vite webb --port 5203 --strictPort", "build": "vite build webb", "test": "node --test webb/prov/",' },
      { fil: "package.json", fran: '"webb": "[^"]*", "webb:bygg": "[^"]*", ', till: "" },
      { fil: "package.json", fran: ', "webb:prov": "[^"]*"', till: "" },
    ],
  },
};

const [slug, ...flaggor] = process.argv.slice(2);
const publicera = flaggor.includes("--publicera");
const app = APPAR[slug];
if (!app) {
  console.error(`Okänd app "${slug ?? ""}". Kända: ${Object.keys(APPAR).join(", ")}`);
  process.exit(1);
}

const sh = (cmd, opt = {}) => execSync(cmd, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], ...opt }).trim();
const git = (dir, ...args) => execFileSync("git", ["-C", dir, ...args], { encoding: "utf8" }).trim();

const arbetsrepo = path.join(os.homedir(), "Projects", app.repo);
// Appen kan ännu vara ett utkast (utkast/appar/), som flyttas till appar/ först efter Pärs ja.
const jsonFil = [path.join(ROT, "appar", `${slug}.json`), path.join(ROT, "utkast", "appar", `${slug}.json`)].find(existsSync);
if (!jsonFil) { console.error(`Hittar ingen json för ${slug} i appar/ eller utkast/appar/.`); process.exit(1); }
const json = JSON.parse(readFileSync(jsonFil, "utf8"));
const oppetNamn = `${app.oppet ?? app.repo}-open`;
const ut = path.join(ROT, ".oppen-kallkod", slug);
const tillagg = path.join(ROT, "oppen-kallkod", slug);

// 1. Arbetsrepots HEAD, utan historik.
const head = git(arbetsrepo, "rev-parse", "--short", "HEAD");
const ocommitat = git(arbetsrepo, "status", "--porcelain");
if (ocommitat) console.log(`Obs: ${app.repo} har ändringar som inte är commitade. De följer inte med.`);
rmSync(ut, { recursive: true, force: true });
mkdirSync(ut, { recursive: true });
sh(`git -C "${arbetsrepo}" archive --format=tar HEAD ${(app.bara ?? []).map((p) => `'${p}'`).join(" ")} | tar -x -C "${ut}"`);
const allaFiler = (dir) => readdirSync(dir).flatMap((namn) => {
  const fil = path.join(dir, namn);
  if (namn === ".git" || namn === "node_modules") return [];
  return statSync(fil).isDirectory() ? allaFiler(fil) : [path.relative(ut, fil)];
});
for (const p of app.utan ?? []) {
  if (!p.includes("*")) { rmSync(path.join(ut, p), { recursive: true, force: true }); continue; }
  const monster = new RegExp("^" + p.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*\*/g, "\u0000").replace(/\*/g, "[^/]*").replace(/\u0000/g, ".*") + "$");
  for (const rel of allaFiler(ut)) if (monster.test(rel)) rmSync(path.join(ut, rel));
}
for (const { fil, fran, till } of app.byt ?? []) {
  const f = path.join(ut, fil), fore = readFileSync(f, "utf8"), efter = fore.replace(new RegExp(fran, "g"), till);
  if (efter === fore) { console.error(`Ersättningen ${fran} hittade inget i ${fil}. Kontrollera APPAR.${slug}.byt.`); process.exit(1); }
  writeFileSync(f, efter);
}

// 2. Licens och tillägg.
const LICENS = app.licens ?? "MIT";
if (LICENS === "MIT") cpSync(path.join(ROT, "oppen-kallkod", "LICENSE"), path.join(ut, "LICENSE"));
else if (!existsSync(path.join(ut, "LICENSE"))) { console.error(`${app.repo} saknar LICENSE, och licensen ${LICENS} ska behållas.`); process.exit(1); }
if (existsSync(path.join(tillagg, "README.md"))) cpSync(path.join(tillagg, "README.md"), path.join(ut, "README.md"));
if (existsSync(path.join(tillagg, "README-tillagg.md"))) {
  const readme = path.join(ut, "README.md");
  const fore = existsSync(readme) ? readFileSync(readme, "utf8").replace(/\s*$/, "\n\n") : "";
  writeFileSync(readme, fore + readFileSync(path.join(tillagg, "README-tillagg.md"), "utf8"));
}
if (existsSync(path.join(tillagg, "filer"))) cpSync(path.join(tillagg, "filer"), ut, { recursive: true });
const pkg = path.join(ut, "package.json");
if (existsSync(pkg)) {
  const p = JSON.parse(readFileSync(pkg, "utf8"));
  if (p.license !== LICENS) {
    p.license = LICENS;
    writeFileSync(pkg, JSON.stringify(p, null, 2) + "\n");
  }
}

// 3. Kontroll: inga hemligheter, ingen privat e-post, inga nyckelfiler.
const fel = [], obs = [];
const NYCKEL = /(sk-ant-[\w-]{10,}|sk-or-v1-[a-f0-9]{10,}|sk-proj-[\w-]{10,}|AIza[\w-]{30,}|ghp_[A-Za-z0-9]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY|sk_live_\w{10,}|whsec_\w{10,}|sb_secret_\w{10,})/;
const FILNAMN = /(^|\/)(\.env(\.(?!example).*)?|.*\.p8|.*\.p12|.*\.mobileprovision|AuthKey.*)$/i;
function gaIgenom(dir) {
  for (const namn of readdirSync(dir)) {
    const fil = path.join(dir, namn);
    const rel = path.relative(ut, fil);
    if (namn === ".git" || namn === "node_modules") continue;
    if (statSync(fil).isDirectory()) { gaIgenom(fil); continue; }
    if (FILNAMN.test(rel)) fel.push(`nyckelfil: ${rel}`);
    if (statSync(fil).size > 2_000_000) continue;
    const text = readFileSync(fil, "latin1");
    if (/@gmail\.com/i.test(text) && !(app.tredjepart ?? []).includes(rel)) fel.push(`gmail-adress i ${rel}`);
    if (text.includes(os.homedir() + "/")) obs.push(rel);
    if (NYCKEL.test(text)) fel.push(`möjlig nyckel i ${rel}`);
  }
}
gaIgenom(ut);
if (fel.length) {
  console.error("Stopp, det här får inte bli publikt:\n  " + fel.join("\n  "));
  process.exit(1);
}
if (obs.length) console.log(`Obs: hemmappens sökväg (${os.homedir()}) står i ${obs.length} fil(er): ${obs.slice(0, 8).join(", ")}${obs.length > 8 ? " …" : ""}`);
const antal = sh(`find "${ut}" -type f | wc -l`);
const storlek = sh(`du -sh "${ut}" | cut -f1`);
console.log(`Kopian av ${json.namn} (${app.repo}@${head}) ligger i ${path.relative(ROT, ut)}: ${antal} filer, ${storlek}. Kontrollen hittade inget.`);
if (!publicera) process.exit(0);

// 4. Publicera: skapa repot första gången, annars en ny commit ovanpå det som finns.
const miljo = {
  ...process.env,
  GIT_AUTHOR_NAME: FORFATTARE.namn, GIT_AUTHOR_EMAIL: FORFATTARE.epost,
  GIT_COMMITTER_NAME: FORFATTARE.namn, GIT_COMMITTER_EMAIL: FORFATTARE.epost,
};
const finns = (() => { try { sh(`gh api repos/${ORG}/${oppetNamn} --jq .name`); return true; } catch { return false; } })();
const meddelande = (rubrik) => `${rubrik}\n\nFrån arbetsrepot ${app.repo} (${head}).\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n`;
const commit = (dir, rubrik) => execFileSync("git", ["-C", dir, "-c", "commit.gpgsign=false", "commit", "-q", "-F", "-"], { input: meddelande(rubrik), env: miljo });

if (!finns) {
  git(ut, "init", "-q", "-b", "main");
  git(ut, "add", "-A");
  commit(ut, `Öppen källkod för ${json.namn}`);
  execFileSync("gh", ["repo", "create", `${ORG}/${oppetNamn}`, "--public", "--source", ut, "--remote", "origin", "--push",
    "--description", json.kort, "--homepage", `https://appar.critero.se/${slug}/`], { stdio: "inherit" });
} else {
  const klon = path.join(ROT, ".oppen-kallkod", `${slug}-klon`);
  rmSync(klon, { recursive: true, force: true });
  execFileSync("git", ["clone", "-q", `https://github.com/${ORG}/${oppetNamn}.git`, klon]);
  sh(`rsync -a --delete --exclude .git "${ut}/" "${klon}/"`);
  git(klon, "add", "-A");
  if (!git(klon, "status", "--porcelain")) {
    console.log(`${oppetNamn} är redan uppdaterat.`);
  } else {
    commit(klon, `Ny version av ${json.namn}`);
    git(klon, "push", "-q", "origin", "main");
  }
}

// 5. Sajten visar knappen Källkod först när repot bevisligen är publikt.
const synlighet = sh(`gh api repos/${ORG}/${oppetNamn} --jq .visibility`);
if (synlighet !== "public") {
  console.error(`${ORG}/${oppetNamn} är ${synlighet}, sajten ändras inte.`);
  process.exit(1);
}
const data = JSON.parse(readFileSync(jsonFil, "utf8"));
const { sluten, snartText, ...kallkod } = data.kallkod ?? {}; // gäller bara innan koden är öppen
data.kallkod = { ...kallkod, repo: `${ORG}/${oppetNamn}`, publik: true, licens: LICENS === "CC-BY-4.0" ? "CC BY 4.0" : LICENS };
writeFileSync(jsonFil, JSON.stringify(data, null, 2) + "\n");
console.log(`Klart: https://github.com/${ORG}/${oppetNamn} är publikt, och ${path.relative(ROT, jsonFil)} pekar dit.`);
