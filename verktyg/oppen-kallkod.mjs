#!/usr/bin/env node
// Gör den öppna kopian av en app på GitHub: Criterio-inc/<repo>-open.
//
// Arbetsrepot är fortfarande privat. Den öppna kopian får bara arbetsrepots senaste commit
// (HEAD), utan historik, med Critero Consulting AB som författare. Den får också MIT-licensen
// i oppen-kallkod/LICENSE och tilläggen i oppen-kallkod/<slug>/:
//   README.md          ersätter appens README (för appar som saknar en)
//   README-tillagg.md  läggs sist i appens README
//   filer/             kopieras in som de är (t.ex. licenstexter för typsnitt)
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
  "walk-and-talk": { repo: "walk-and-talk", utan: ["DerivedData-arkiv"] },
  snosvangen: { repo: "snosvangen" },
  smalandsby: { repo: "smalandsby" },
  vida: { repo: "vida" },
  slidestage: { repo: "slidestage" },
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
const json = JSON.parse(readFileSync(path.join(ROT, "appar", `${slug}.json`), "utf8"));
const oppetNamn = `${app.repo}-open`;
const ut = path.join(ROT, ".oppen-kallkod", slug);
const tillagg = path.join(ROT, "oppen-kallkod", slug);

// 1. Arbetsrepots HEAD, utan historik.
const head = git(arbetsrepo, "rev-parse", "--short", "HEAD");
const ocommitat = git(arbetsrepo, "status", "--porcelain");
if (ocommitat) console.log(`Obs: ${app.repo} har ändringar som inte är commitade. De följer inte med.`);
rmSync(ut, { recursive: true, force: true });
mkdirSync(ut, { recursive: true });
sh(`git -C "${arbetsrepo}" archive --format=tar HEAD | tar -x -C "${ut}"`);
for (const p of app.utan ?? []) rmSync(path.join(ut, p), { recursive: true, force: true });

// 2. Licens och tillägg.
cpSync(path.join(ROT, "oppen-kallkod", "LICENSE"), path.join(ut, "LICENSE"));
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
  if (p.license !== "MIT") {
    p.license = "MIT";
    writeFileSync(pkg, JSON.stringify(p, null, 2) + "\n");
  }
}

// 3. Kontroll: inga hemligheter, ingen privat e-post, inga nyckelfiler.
const fel = [];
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
    if (/@gmail\.com/i.test(text)) fel.push(`gmail-adress i ${rel}`);
    if (NYCKEL.test(text)) fel.push(`möjlig nyckel i ${rel}`);
  }
}
gaIgenom(ut);
if (fel.length) {
  console.error("Stopp, det här får inte bli publikt:\n  " + fel.join("\n  "));
  process.exit(1);
}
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
const meddelande = (rubrik) => `${rubrik}\n\nFrån arbetsrepot ${app.repo} (${head}).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n`;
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
const jsonFil = path.join(ROT, "appar", `${slug}.json`);
const data = JSON.parse(readFileSync(jsonFil, "utf8"));
data.kallkod = { ...data.kallkod, repo: `${ORG}/${oppetNamn}`, publik: true, licens: "MIT" };
writeFileSync(jsonFil, JSON.stringify(data, null, 2) + "\n");
console.log(`Klart: https://github.com/${ORG}/${oppetNamn} är publikt, och appar/${slug}.json pekar dit.`);
