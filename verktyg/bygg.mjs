// Bygger appar.critero.se från appar/*.json till dist/.
//
// En app = en fil i appar/. Sidorna, bilderna och sitemap genereras ur filerna,
// så att en ny app bara kräver en ny json och en mapp i bilder/.
// Bilderna skalas med sharp till webp i några bredder och cachas i .bildcache/.
// Bygget är atomiskt: allt skrivs till .dist-<pid> och byter plats med dist/ sist.
import { readFile, writeFile, mkdir, readdir, cp, rm, rename, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROT, "src");
// UT byter målmapp, så att ett kontrollbygge inte krockar med dev-serverns dist/.
const SLUT = path.join(ROT, process.env.UT || "dist");
const TMP = path.join(ROT, `.dist-${process.pid}`);
const CACHE = path.join(ROT, ".bildcache");
const SAJT = "https://appar.critero.se";
// Betalapparna (saljappar/*.json) får en egen säljsida ur saljsidor/<slug>.html och en egen adress,
// <slug>.critero.se, och syns inte i översikten. vercel.json skickar den adressens startsida till /<slug>/.
// Utkast byggs bara lokalt med UTKAST=1, som dev-servern sätter. Ett vanligt bygge,
// till exempel på Vercel, tar aldrig med dem. Utkasten ligger i utkast/appar och utkast/bilder,
// som är gitignorerade, så att varken text eller bilder hamnar i det publika repot.
const VISA_UTKAST = process.env.UTKAST === "1";
const GH = "https://github.com/";

// ── Hjälpare ───────────────────────────────────────────────────────────────
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const hash = (buf) => createHash("sha256").update(buf).digest("hex").slice(0, 12);
const finns = (p) => stat(p).then(() => true, () => false);

// Textfärg på accenten: vit eller husets svarta, den som ger bäst kontrast (WCAG).
function accentText(hex) {
  const c = hex.replace("#", "").match(/../g).map((x) => parseInt(x, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  const L = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  const motVit = 1.05 / (L + 0.05), motSvart = (L + 0.05) / (0.0103 + 0.05);
  return motVit >= motSvart ? "#FFFFFF" : "#1A1A12";
}
const tema = (hex) => `--accent:${hex};--accent-ink:${accentText(hex)}`;

// Ikonerna kommer från Phosphor (@phosphor-icons/core, MIT). Funktioner och integritet ritas i tvåton
// ("duotone"), knappar och pilar i fet linje ("bold"). Ikonnamnen i appar/*.json är Phosphors namn.
const UI_IKONER = { github: "github-logo", "code-xml": "code", smartphone: "device-mobile", download: "download-simple", "gamepad-2": "game-controller" };
const ikonCache = new Map();
async function ikon(namn, klass = "ikon", vikt = "bold") {
  const nyckel = `${vikt}/${namn}`;
  if (!ikonCache.has(nyckel)) {
    const egen = path.join(SRC, "ikoner", `${namn}.svg`);
    const ph = UI_IKONER[namn] || namn;
    const fil = (await finns(egen)) ? egen : path.join(ROT, "node_modules/@phosphor-icons/core/assets", vikt, `${ph}-${vikt}.svg`);
    if (!(await finns(fil))) throw new Error(`Ikonen "${namn}" finns inte i Phosphor (${vikt}).`);
    const svg = (await readFile(fil, "utf8"))
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/(<svg[^>]*?)\s(width|height)="[^"]*"/g, "$1")
      .replace(/(<svg[^>]*?)\s(width|height)="[^"]*"/g, "$1")
      .replace(/class="[^"]*"/, "")
      .replace("<svg", '<svg aria-hidden="true" focusable="false" class="__K"')
      .replace(/\n\s*/g, "")
      .trim();
    ikonCache.set(nyckel, svg);
  }
  return ikonCache.get(nyckel).replace("__K", klass);
}

// Externa länkar öppnas i nytt fönster så att besökaren hittar tillbaka (Pärs regel för sajterna).
async function extern(url, innehall, klass = "") {
  return `<a href="${esc(url)}"${klass ? ` class="${klass}"` : ""} target="_blank" rel="noopener">${innehall}<span class="dold"> (öppnas i nytt fönster)</span></a>`;
}

// ── Bilder ─────────────────────────────────────────────────────────────────
// Varje källbild blir webp i de bredder som är mindre än originalet (plus originalbredden
// om alla önskade bredder är större). Resultatet cachas per innehåll och bredd.
async function bild(slug, fil, bredder) {
  const kalla = path.join(BILDROT.get(slug), fil);
  if (!(await finns(kalla))) throw new Error(`Bilden saknas: bilder/${slug}/${fil}`);
  const buf = await readFile(kalla);
  const meta = await sharp(buf).metadata();
  const h = hash(buf);
  const bas = path.parse(fil).name;
  let valda = bredder.filter((b) => b < meta.width);
  if (valda.length < bredder.length) valda.push(Math.min(meta.width, bredder[bredder.length - 1]));
  valda = [...new Set(valda)].sort((a, b) => a - b);
  const ut = [];
  for (const b of valda) {
    const namn = `${bas}-${b}.webp`;
    const cachefil = path.join(CACHE, `${h}-${b}.webp`);
    if (!(await finns(cachefil))) {
      await mkdir(CACHE, { recursive: true });
      await sharp(buf).resize({ width: b, withoutEnlargement: true }).webp({ quality: 82 }).toFile(cachefil);
    }
    const mal = path.join(TMP, "bilder", slug, namn);
    await mkdir(path.dirname(mal), { recursive: true });
    await cp(cachefil, mal);
    ut.push({ b, url: `/bilder/${slug}/${namn}` });
  }
  const storst = ut[ut.length - 1];
  return {
    src: storst.url,
    srcset: ut.map((u) => `${u.url} ${u.b}w`).join(", "),
    w: storst.b,
    h: Math.round((storst.b * meta.height) / meta.width),
  };
}

// Ikonen blir också en png för delningsbilder och apple-touch.
async function appikon(app) {
  const i = await bild(app.slug, app.ikon, [96, 192, 384, 640]);
  const png = path.join(TMP, "bilder", app.slug, "ikon-512.png");
  await sharp(path.join(BILDROT.get(app.slug), app.ikon)).resize(512, 512).png().toFile(png);
  return { ...i, png: `/bilder/${app.slug}/ikon-512.png` };
}

const BREDD = { iphone: [360, 720], liggande: [800, 1600], ipad: [540, 1080], mac: [800, 1600], webb: [800, 1600], annat: [800, 1600] };

// ── Data ───────────────────────────────────────────────────────────────────
const KRAV = ["slug", "namn", "rad", "kort", "plattformar", "kategorier", "ikon", "status"];
const KATEGORIER = { iphone: "iPhone och iPad", mac: "Mac", webb: "Webb", spel: "Spel" };
const STATUS = { appstore: "I App Store", mac: "Mac-app", webb: "Webbapp", ny: "Ny" };

// Var varje apps källbilder ligger: bilder/<slug> eller utkast/bilder/<slug>.
const BILDROT = new Map();

async function lasAppar() {
  const kallor = [{ data: "appar", bilder: "bilder", utkast: false }, { data: "saljappar", bilder: "bilder", utkast: false, salj: true }];
  if (VISA_UTKAST && (await finns(path.join(ROT, "utkast/appar")))) kallor.push({ data: "utkast/appar", bilder: "utkast/bilder", utkast: true });
  const appar = [];
  for (const kalla of kallor) for (const f of (await readdir(path.join(ROT, kalla.data))).filter((f) => f.endsWith(".json")).sort()) {
    const app = JSON.parse(await readFile(path.join(ROT, kalla.data, f), "utf8"));
    if (kalla.utkast) app.utkast = true;
    if (kalla.salj) {
      app.salj = true;
      if (!/^https:\/\/[a-z0-9-]+\.critero\.se$/.test(app.adress || "")) throw new Error(`${f}: adress ska vara https://<namn>.critero.se`);
    }
    if (BILDROT.has(app.slug)) throw new Error(`${f}: slug "${app.slug}" finns två gånger`);
    BILDROT.set(app.slug, path.join(ROT, kalla.bilder, app.slug));
    for (const k of KRAV) if (app[k] == null) throw new Error(`${f}: fältet "${k}" saknas`);
    if (`${app.slug}.json` !== f) throw new Error(`${f}: slug "${app.slug}" matchar inte filnamnet`);
    for (const k of app.kategorier) if (!KATEGORIER[k]) throw new Error(`${f}: okänd kategori "${k}"`);
    if (!STATUS[app.status]) throw new Error(`${f}: okänd status "${app.status}"`);
    if (app.accent && !/^#[0-9a-f]{6}$/i.test(app.accent)) throw new Error(`${f}: accent ska vara #rrggbb`);
    if (app.utkast && !VISA_UTKAST) continue;
    appar.push(app);
  }
  return appar.sort((a, b) => (a.ordning ?? 99) - (b.ordning ?? 99) || a.namn.localeCompare(b.namn, "sv"));
}

// ── Gemensamma delar ───────────────────────────────────────────────────────
async function sidhuvud(aktiv) {
  return `
<a class="hoppa" href="#innehall">Hoppa till innehållet</a>
<header class="sh">
  <div class="sh__inre">
    <a class="sh__logga" href="/" aria-label="Critero appar, till startsidan">
      <img src="/assets/critero-tecken.png" alt="" width="36" height="26">
      <span class="sh__namn">Critero</span><span class="sh__under">/ appar</span>
    </a>
    <nav class="sh__nav" aria-label="Huvudmeny">
      <a href="/#apparna"${aktiv === "appar" ? ' aria-current="page"' : ""}>Apparna</a>
      <a href="/#bygg-vidare">Bygg vidare</a>
      ${await extern("https://www.criteroconsulting.se", "Om Critero")}
      ${await extern("https://github.com/Criterio-inc", `${await ikon("github")}<span>GitHub</span>`, "knapp knapp--mork knapp--liten")}
      <button class="temaknapp" type="button" hidden aria-label="Mörkt läge" aria-pressed="false">${await ikon("moon", "ikon temaknapp__mane")}${await ikon("sun", "ikon temaknapp__sol")}</button>
    </nav>
  </div>
</header>`;
}

async function sidfot() {
  return `
<footer class="sf">
  <div class="sf__inre">
    <p>Critero Consulting AB · Appar av Pär Levander, byggda tillsammans med Claude</p>
    <ul>
      <li><a href="mailto:kontakt@criteroconsulting.se">kontakt@criteroconsulting.se</a></li>
      <li>${await extern("https://github.com/Criterio-inc", "GitHub")}</li>
      <li>${await extern("https://www.criteroconsulting.se", "criteroconsulting.se")}</li>
    </ul>
  </div>
</footer>`;
}

function sida({ titel, beskrivning, sokvag, kropp, delningsbild, tema }) {
  const url = SAJT + sokvag;
  return `<!doctype html>
<html lang="sv">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titel)}</title>
<meta name="description" content="${esc(beskrivning)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="sv_SE">
<meta property="og:title" content="${esc(titel)}">
<meta property="og:description" content="${esc(beskrivning)}">
<meta property="og:url" content="${url}">
${delningsbild ? `<meta property="og:image" content="${SAJT}${delningsbild}">` : ""}
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#F5F1E6" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#16150F" media="(prefers-color-scheme: dark)">
<script>try{var t=localStorage.getItem("tema");if(t==="ljust"||t==="mork")document.documentElement.dataset.tema=t}catch(e){}</script>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/SpaceGrotesk-Variable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=__CSS__">
<script src="/assets/js/tema.js?v=__CSS__" defer></script>
</head>
<body${tema ? ` style="${tema}"` : ""}>
${kropp}
</body>
</html>
`;
}

// ── Kort och märken ────────────────────────────────────────────────────────
const plattformsrad = (app) => app.plattformar.map((p) => p.toUpperCase()).join(" · ");
const statusMarke = (app) => app.utkast
  ? `<span class="marke marke--utkast">Utkast</span>`
  : `<span class="marke marke--${app.status}">${esc(app.statusEtikett || STATUS[app.status])}</span>`;

function kallkod(app) {
  const k = app.kallkod || {};
  return { repo: k.repo || null, publik: !!k.publik, sluten: !!k.sluten && !k.publik, licens: k.licens || null, url: k.repo ? GH + k.repo : null };
}

async function appkort(app, ik) {
  const k = kallkod(app);
  return `
      <li class="kort" data-kat="${app.kategorier.join(" ")}">
        <a class="kort__lank" href="/${app.slug}/">
          <img class="kort__ikon" src="${ik.src}" srcset="${ik.srcset}" sizes="72px" width="72" height="72" alt="" loading="lazy">
          <span class="kort__namn">${esc(app.namn)}</span>
          <span class="kort__platt">${esc(plattformsrad(app))}</span>
        </a>
        <p class="kort__text">${esc(app.kort)}</p>
        <div class="kort__fot">
          ${statusMarke(app)}
          ${k.publik ? await extern(k.url, `${await ikon("code-xml")}<span>Källkod</span>`, "kort__kod") : k.sluten ? "" : `<span class="kort__kod kort__kod--snart">Källkoden kommer</span>`}
        </div>
      </li>`;
}

// Betalapparna visas för sig längst ned på startsidan och länkar till sina egna adresser.
async function betalkortet(app, ik) {
  const adress = new URL(app.adress).hostname;
  return `
      <li class="kort kort--betal">
        ${await extern(app.adress, `
          <img class="kort__ikon" src="${ik.src}" srcset="${ik.srcset}" sizes="72px" width="72" height="72" alt="" loading="lazy">
          <span class="kort__namn">${esc(app.namn)}</span>
          <span class="kort__platt">${esc(plattformsrad(app))}</span>`, "kort__lank")}
        <p class="kort__text">${esc(app.kort)}</p>
        <div class="kort__fot">
          ${statusMarke(app)}
          <span class="kort__adress">${esc(adress)}${await ikon("arrow-up-right")}</span>
        </div>
      </li>`;
}

// ── Startsidan ─────────────────────────────────────────────────────────────
async function startsida(appar, salj, ikoner, bilder) {
  const iStore = appar.filter((a) => a.status === "appstore").length;
  const publika = appar.filter((a) => kallkod(a).publik).length;
  const utvald = appar.find((a) => a.utvald);
  const raknat = (k) => appar.filter((a) => k === "alla" || a.kategorier.includes(k)).length;
  const filter = [["alla", "Alla"], ...Object.entries(KATEGORIER)]
    .map(([k, l], i) => `<button type="button" class="filter__val" data-filter="${k}" aria-pressed="${i === 0}">${l} <span class="filter__antal">${raknat(k)}</span></button>`)
    .join("\n        ");

  const rutnat = appar.slice(0, 12).map((a, i) => {
    const ik = ikoner[a.slug];
    return `<img class="hero__ikon" style="--v:${[-4, 3, -2, 5, 2, -5, 4, -3, -4, 3, 5, -2][i]}deg" src="${ik.src}" srcset="${ik.srcset}" sizes="104px" width="104" height="104" alt="${esc(a.namn)}">`;
  }).join("\n        ");

  let utvaldHtml = "";
  if (utvald) {
    const ik = ikoner[utvald.slug];
    const b = (bilder[utvald.slug] || []).slice(0, 2);
    const knapp = utvald.lankar?.appStore
      ? await extern(utvald.lankar.appStore, `<span>Hämta i App Store</span>${await ikon("arrow-up-right")}`, "knapp knapp--sekundar")
      : "";
    utvaldHtml = `
  <section class="utvald" aria-labelledby="utvald-rubrik" style="${tema(utvald.accent || "#2E5A45")}">
    <div class="utvald__text">
      <p class="ogon">${esc(utvald.utvaldEtikett || "Nytt i App Store")}</p>
      <div class="utvald__namn">
        <img src="${ik.src}" srcset="${ik.srcset}" sizes="76px" width="76" height="76" alt="">
        <h2 id="utvald-rubrik">${esc(utvald.namn)}</h2>
      </div>
      <p class="utvald__rad">${esc(utvald.kort)}</p>
      <div class="knapprad">
        <a class="knapp knapp--accent" href="/${utvald.slug}/"><span>Läs om ${esc(utvald.namn)}</span>${await ikon("arrow-right")}</a>
        ${knapp}
      </div>
    </div>
    <div class="utvald__bilder utvald__bilder--${b.map((x) => x.enhet).join("-")}">
      ${b.map((x, i) => `<img class="utvald__bild utvald__bild--${x.enhet}${i ? " utvald__bild--fram" : ""}" src="${x.src}" srcset="${x.srcset}" sizes="(min-width: 900px) 40vw, 90vw" width="${x.w}" height="${x.h}" alt="${esc(x.text)}" loading="lazy">`).join("\n      ")}
    </div>
  </section>`;
  }

  const kort = (await Promise.all(appar.map((a) => appkort(a, ikoner[a.slug])))).join("");
  const betalkort = (await Promise.all(salj.map((a) => betalkortet(a, ikoner[a.slug])))).join("");

  const kropp = `${await sidhuvud("appar")}
<main id="innehall">
  <section class="hero" aria-labelledby="hero-rubrik">
    <div class="hero__text">
      <p class="ogon">iPhone · iPad · Mac · Webb · Öppen källkod</p>
      <h1 id="hero-rubrik">Små appar som gör <mark>en</mark> sak bra.</h1>
      <p class="hero__ingress">Egna appar och spel till iPhone, iPad, Mac och webben, byggda av Pär Levander tillsammans med Claude. De är gratis, och tanken är att all källkod ska ligga öppen så att du kan göra en egen variant.</p>
      <div class="knapprad">
        <a class="knapp knapp--mork" href="#apparna"><span>Se alla appar</span>${await ikon("arrow-down", "ikon")}</a>
        <a class="knapp knapp--ljus" href="#bygg-vidare">${await ikon("code-xml")}<span>Bygg vidare</span></a>
      </div>
      <p class="hero__siffror">${appar.length} appar · ${iStore} i App Store · ${publika} med öppen källkod · Gratis</p>
    </div>
    <div class="hero__rutnat" aria-hidden="true">
        ${rutnat}
    </div>
  </section>
${utvaldHtml}
  <section class="appar" id="apparna" aria-labelledby="appar-rubrik">
    <div class="appar__topp">
      <h2 id="appar-rubrik">Alla appar</h2>
      <div class="filter" role="group" aria-label="Visa appar för">
        ${filter}
      </div>
    </div>
    <p class="dold" aria-live="polite" id="filter-status"></p>
    <ul class="rutnat" role="list">${kort}
    </ul>
  </section>

  <section class="bygg" id="bygg-vidare" aria-labelledby="bygg-rubrik">
    <div class="bygg__inre">
      <div class="bygg__topp">
        <div class="bygg__text">
          <p class="ogon ogon--ljus">Bygg vidare</p>
          <h2 id="bygg-rubrik">Ta en app och gör den till din</h2>
          <p>Varje app får ett publikt repo med licens, byggsteg och en CLAUDE.md som berättar för Claude Code hur projektet hänger ihop. Du behöver inte vara utvecklare för att börja. Några repon är redan ute, och resten följer när de är genomsökta och städade.</p>
        </div>
        <div class="bygg__hoger">
          <figure class="par">
            <img class="par__bild" src="/assets/par-levander-320.webp" srcset="/assets/par-levander-320.webp 320w, /assets/par-levander-480.webp 480w" sizes="(max-width: 600px) 112px, 150px" width="150" height="150" alt="Tecknad bild av Pär Levander med Criteros lilla spöke på axeln" loading="lazy">
            <figcaption class="par__bubbla">Det är inte jag heller. Allt här har jag byggt tillsammans med Claude.<span class="par__namn">Pär Levander</span></figcaption>
          </figure>
          ${await extern("https://github.com/Criterio-inc", `<span>Alla repon på GitHub</span>${await ikon("arrow-up-right")}`, "knapp knapp--kontur")}
        </div>
      </div>
      <ol class="steg" role="list">
        <li><span class="steg__nr">1</span><h3>Hämta koden</h3><pre><code><span class="prompt">$</span> git clone https://github.com/Criterio-inc/toytorque</code></pre></li>
        <li><span class="steg__nr">2</span><h3>Öppna i Claude Code</h3><p>Skriv till exempel: ”Läs CLAUDE.md, bygg appen och starta den.”</p></li>
        <li><span class="steg__nr">3</span><h3>Gör den till din</h3><p>Byt namn, färger och ikon. Licensen tillåter det, så länge upphovsraden följer med.</p></li>
      </ol>
    </div>
  </section>
${betalkort ? `
  <section class="betal" id="storre-appar" aria-labelledby="betal-rubrik">
    <div class="betal__topp">
      <p class="ogon">Med AI inbyggt</p>
      <h2 id="betal-rubrik">Större appar</h2>
      <p>Fyra mer avancerade appar med konton och AI som gör en del av jobbet. AI:n läser handskriften i gamla fotoalbum, är bollplank när du skriver roman, sammanfattar idéerna efter en workshop och svarar på frågor om odling. Sådant kostar att driva, så apparna har ett pris. Var och en har en egen sida där du kan läsa mer.</p>
    </div>
    <ul class="betal__lista" role="list">${betalkort}
    </ul>
  </section>` : ""}
</main>
${await sidfot()}
<script src="/assets/js/filter.js" defer></script>`;

  return sida({
    titel: "Critero appar · Små appar som gör en sak bra",
    beskrivning: `${appar.length} appar och spel till iPhone, iPad, Mac och webben av Pär Levander. Gratis, och källkoden ska ligga öppen så att du kan bygga vidare.`,
    sokvag: "/",
    kropp,
    delningsbild: "/delningsbild.png",
  });
}

// ── Appsidan ───────────────────────────────────────────────────────────────
async function knappar(app) {
  const l = app.lankar || {};
  const ut = [];
  if (l.appStore) ut.push(await extern(l.appStore, `${await ikon("smartphone")}<span>Hämta i App Store</span>`, "knapp knapp--accent"));
  if (l.macAppStore) ut.push(await extern(l.macAppStore, `${await ikon("monitor")}<span>Hämta i Mac App Store</span>`, `knapp ${ut.length ? "knapp--sekundar" : "knapp--accent"}`));
  if (l.nedladdning) ut.push(await extern(l.nedladdning, `${await ikon("download")}<span>${esc(l.nedladdningText || "Ladda ned för Mac")}</span>`, `knapp ${ut.length ? "knapp--sekundar" : "knapp--accent"}`));
  if (l.hemsida) ut.push(await extern(l.hemsida, `${await ikon("globe")}<span>Till ${esc(new URL(l.hemsida).hostname)}</span>`, `knapp ${ut.length ? "knapp--sekundar" : "knapp--accent"}`));
  if (l.deltagare) ut.push(await extern(l.deltagare, `${await ikon("qr-code")}<span>Gå med i en workshop</span>`, "knapp knapp--ljus"));
  if (l.webb) ut.push(await extern(l.webb, `${await ikon(app.kategorier.includes("spel") ? "gamepad-2" : "globe")}<span>${esc(l.webbText || (app.kategorier.includes("spel") ? "Spela i webbläsaren" : "Öppna webbappen"))}</span>`, `knapp ${ut.length ? "knapp--sekundar" : "knapp--accent"}`));
  return ut;
}

async function appsida(app, alla, ikoner, bilder) {
  const ik = ikoner[app.slug];
  const b = bilder[app.slug] || [];
  const k = kallkod(app);
  const l = app.lankar || {};
  const accent = app.accent || "#2E5A45";
  const knapprad = await knappar(app);
  const ingenNedladdning = !knapprad.length;
  if (ingenNedladdning && !k.publik) knapprad.push(`<span class="knapp knapp--inaktiv" aria-disabled="true">${esc(app.saknasText || "Nedladdning kommer")}</span>`);
  if (!k.sluten) knapprad.push(k.publik
    ? await extern(k.url, `${await ikon("github")}<span>${ingenNedladdning ? "Hämta koden på GitHub" : "Källkod"}</span>`, `knapp ${ingenNedladdning ? "knapp--accent" : "knapp--ljus"}`)
    : `<a class="knapp knapp--ljus" href="#kallkod">${await ikon("code-xml")}<span>Källkoden kommer</span></a>`);

  const heroBilder = b.slice(0, app.heroAntal ?? 2);
  const hero = heroBilder.length ? `
    <div class="ah__bilder ah__bilder--${heroBilder.map((x) => x.enhet).join("-")}">
      ${heroBilder.map((x, i) => `<img class="enhet enhet--${x.enhet}${i ? " enhet--fram" : ""}" src="${x.src}" srcset="${x.srcset}" sizes="${x.enhet === "iphone" ? "(min-width: 900px) 18vw, 40vw" : "(min-width: 900px) 46vw, 92vw"}" width="${x.w}" height="${x.h}" alt="${esc(x.text)}"${i ? ' loading="lazy"' : ""}>`).join("\n      ")}
    </div>` : `
    <div class="ah__bilder ah__bilder--ikon">
      <img class="ah__storikon" src="${ik.src}" srcset="${ik.srcset}" sizes="(min-width: 900px) 300px, 50vw" width="300" height="300" alt="">
    </div>`;

  const sektioner = [];

  if (app.ingress?.length) {
    sektioner.push(`
  <section class="ingress" aria-label="Om ${esc(app.namn)}">
    ${app.ingress.map((p) => `<p>${esc(p)}</p>`).join("\n    ")}
  </section>`);
  }

  if (app.film) {
    sektioner.push(`
  <section class="film" aria-labelledby="film-rubrik">
    <h2 id="film-rubrik">Se ${esc(app.namn)} i farten</h2>
    <video controls preload="none" playsinline ${app.film.affisch ? `poster="${esc(app.film.affisch)}"` : ""} src="${esc(app.film.fil)}"></video>
  </section>`);
  }

  if (app.funktioner?.lista?.length) {
    const lista = await Promise.all(app.funktioner.lista.map(async (f) => `
      <li>
        ${f.ikon ? `<span class="funk__ikon">${await ikon(f.ikon, "ikon", "duotone")}</span>` : ""}
        <h3>${esc(f.titel)}</h3>
        <p>${esc(f.text)}</p>
      </li>`));
    sektioner.push(`
  <section class="funk" aria-labelledby="funk-rubrik">
    <h2 id="funk-rubrik">${esc(app.funktioner.rubrik || "Det här kan " + app.namn)}</h2>
    <ul class="funk__lista" role="list">${lista.join("")}
    </ul>
  </section>`);
  }

  // Galleriet visar alla bilder med bildtext, men bara när det finns fler än heron visar.
  if (b.length > heroBilder.length) {
    sektioner.push(`
  <section class="galleri" aria-labelledby="galleri-rubrik">
    <h2 id="galleri-rubrik">Så ser det ut</h2>
    <ul class="galleri__rad" role="list">
      ${b.map((x) => `<li class="galleri__post galleri__post--${x.enhet}"><figure><img src="${x.src}" srcset="${x.srcset}" sizes="${x.enhet === "iphone" ? "280px" : x.enhet === "liggande" ? "(min-width: 900px) 560px, 86vw" : "(min-width: 900px) 640px, 86vw"}" width="${x.w}" height="${x.h}" alt="${esc(x.text)}" loading="lazy"><figcaption>${esc(x.text)}</figcaption></figure></li>`).join("\n      ")}
    </ul>
  </section>`);
  }

  if (app.priser?.planer?.length) {
    const pr = app.priser;
    const planer = pr.planer.map((x) => `
      <li class="pris__plan${x.markerad ? " pris__plan--markerad" : ""}">
        <h3>${esc(x.namn)}</h3>
        <p class="pris__belopp"><strong>${esc(x.pris)}</strong>${x.per ? ` <span>${esc(x.per)}</span>` : ""}</p>
        ${x.text ? `<p class="pris__text">${esc(x.text)}</p>` : ""}
        ${x.lista?.length ? `<ul role="list">${x.lista.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
      </li>`).join("");
    sektioner.push(`
  <section class="pris" aria-labelledby="pris-rubrik">
    <p class="ogon">Priset</p>
    <h2 id="pris-rubrik">${esc(pr.rubrik || "Vad kostar det?")}</h2>
    ${pr.text ? `<p class="pris__ingress">${esc(pr.text)}</p>` : ""}
    <ul class="pris__planer pris__planer--${pr.planer.length}" role="list">${planer}
    </ul>
    ${pr.not ? `<p class="pris__not">${esc(pr.not)}</p>` : ""}
  </section>`);
  }

  if (app.integritet) {
    const lista = await Promise.all((app.integritet.lista || []).map(async (p) => `<li>${p.ikon ? await ikon(p.ikon, "ikon", "duotone") : ""}<div><h3>${esc(p.titel)}</h3><p>${esc(p.text)}</p></div></li>`));
    sektioner.push(`
  <section class="integ${lista.length ? "" : " integ--enkel"}" aria-labelledby="integ-rubrik">
    <div class="integ__text">
      <h2 id="integ-rubrik">${esc(app.integritet.rubrik || "Dina uppgifter")}</h2>
      ${app.integritet.text ? `<p>${esc(app.integritet.text)}</p>` : ""}
      ${l.integritet ? `<p>${await extern(l.integritet, "Läs hela integritetspolicyn")}</p>` : ""}
    </div>
    ${lista.length ? `<ul class="integ__lista" role="list">${lista.join("")}</ul>` : ""}
  </section>`);
  }

  // Källkoden: publikt repo visar klonkommandot, annars ett ärligt besked.
  const byggdMed = (app.kallkod?.byggdMed || []).map((t) => `<li>${esc(t)}</li>`).join("");
  sektioner.push(`
  <section class="kallkod" id="kallkod" aria-labelledby="kod-rubrik">
    <div class="kallkod__text">
      <p class="ogon ogon--ljus">${k.publik ? `Öppen källkod${k.licens ? ` · ${esc(k.licens)}` : ""}` : k.sluten ? "Under huven" : "Källkod"}</p>
      <h2 id="kod-rubrik">${k.sluten ? `Så är ${esc(app.namn)} gjort` : `Bygg vidare på ${esc(app.namn)}`}</h2>
      ${k.publik
        ? `<p>Koden ligger på GitHub${k.licens ? ` under ${esc(k.licens)}-licensen` : ""}. Klona repot, öppna det i Claude Code och be om en egen variant.</p>
      <pre><code><span class="prompt">$</span> git clone ${esc(k.url)}</code></pre>
      <p>${await extern(k.url, `<span>${esc(k.repo)} på GitHub</span>${await ikon("arrow-up-right")}`, "knapp knapp--kontur")}</p>`
        : `<p>${esc(app.kallkod?.snartText || "Repot städas och gås igenom innan det blir publikt. När det är klart dyker länken upp här.")}</p>`}
    </div>
    ${byggdMed ? `<div class="kallkod__med"><h3>Byggd med</h3><ul role="list">${byggdMed}</ul></div>` : ""}
  </section>`);

  if (app.fragor?.length) {
    sektioner.push(`
  <section class="fragor" aria-labelledby="fragor-rubrik">
    <h2 id="fragor-rubrik">Vanliga frågor</h2>
    ${app.fragor.map((f) => `<details><summary>${esc(f.fraga)}</summary><p>${esc(f.svar)}</p></details>`).join("\n    ")}
  </section>`);
  }

  const fakta = [
    ["Plattformar", app.plattformar.join(", ")],
    ["Kräver", app.krav],
    ["Pris", app.pris || "Gratis"],
    ["Version", app.version],
  ].filter(([, v]) => v);
  const stod = [l.hemsida && ["Webbplats", l.hemsida], l.support && ["Support", l.support], l.integritet && ["Integritet", l.integritet], l.villkor && ["Villkor", l.villkor]].filter(Boolean);
  sektioner.push(`
  <section class="fakta" aria-label="Fakta om ${esc(app.namn)}">
    <dl>
      ${fakta.map(([t, v]) => `<div><dt>${t}</dt><dd>${Array.isArray(v) ? v.map(esc).join("<br>") : esc(v)}</dd></div>`).join("\n      ")}
    </dl>
    ${stod.length ? `<ul class="fakta__lankar" role="list">${(await Promise.all(stod.map(async ([t, u]) => `<li>${await extern(u, t)}</li>`))).join("")}</ul>` : ""}
  </section>`);

  const andra = alla.filter((a) => a.slug !== app.slug).slice(0, 8);
  const fler = andra.map((a) => `<li><a href="/${a.slug}/"><img src="${ikoner[a.slug].src}" srcset="${ikoner[a.slug].srcset}" sizes="56px" width="56" height="56" alt="" loading="lazy"><span>${esc(a.namn)}</span></a></li>`).join("");

  const kropp = `${await sidhuvud("")}
<main id="innehall" class="appsida">
  ${app.utkast ? `<p class="utkastrad" role="note"><strong>Utkast.</strong> Sidan syns bara i den lokala förhandsvisningen och följer inte med när sajten publiceras.</p>` : ""}
  <section class="ah" aria-labelledby="app-rubrik">
    <div class="ah__text">
      <a class="tillbaka" href="/#apparna">${await ikon("arrow-left")}<span>Alla appar</span></a>
      <img class="ah__ikon" src="${ik.src}" srcset="${ik.srcset}" sizes="112px" width="112" height="112" alt="">
      <p class="ogon">${esc(plattformsrad(app))}</p>
      <h1 id="app-rubrik" style="--tecken: ${[...app.namn].length}">${esc(app.namn)}</h1>
      <p class="ah__rad">${esc(app.rad)}</p>
      <div class="knapprad">
        ${knapprad.join("\n        ")}
      </div>
      <p class="ah__fakta">${esc([app.pris || "Gratis", k.publik && `Öppen källkod${k.licens ? ` (${k.licens})` : ""}`, app.version && `Version ${app.version}`].filter(Boolean).join(" · "))}</p>
    </div>${hero}
  </section>
${sektioner.join("\n")}
  <nav class="fler" aria-labelledby="fler-rubrik">
    <h2 id="fler-rubrik">Fler appar</h2>
    <ul role="list">${fler}</ul>
    <p><a href="/#apparna">Se alla ${alla.length} appar</a></p>
  </nav>
</main>
${await sidfot()}`;

  return sida({
    titel: `${app.namn} · ${app.rad}`,
    beskrivning: app.beskrivning || app.kort,
    sokvag: `/${app.slug}/`,
    kropp,
    delningsbild: ik.png,
    tema: tema(accent),
  });
}

// ── Betalapparnas säljsidor ────────────────────────────────────────────────
// saljsidor/<slug>.html är en egen sida i appens egen stil (typsnitt och färger), byggd efter mock-upen.
// Filen innehåller sidans <style>, kropp och eventuella <script>. Bygget fyller i:
//   src="ikon"            appens ikon
//   src="bild:<fil>"      en bild ur appens "bilder" i json, med srcset och mått
//   {{lankar.<namn>}}     en länk ur appens "lankar" i json
// Externa länkar öppnas i nytt fönster med en dold förklaring, som på resten av sajten.
// Svenska är grundspråket. Har json-filen "sprak": { "en": { rad, beskrivning } } byggs också
// saljsidor/<slug>.en.html till /<slug>/en/. Den filen har bara text, och {{stil}} och {{skript}}
// hämtar <style> och <script> ur den svenska filen, så att utseendet bara finns på ett ställe.
const SALJ_SPRAK = {
  sv: { mapp: "", locale: "sv_SE", hoppa: "Hoppa till innehållet", nyttFonster: "(öppnas i nytt fönster)" },
  en: { mapp: "en/", locale: "en_US", hoppa: "Skip to content", nyttFonster: "(opens in a new window)" },
};
const SALJ_BAS = `*,*::before,*::after{box-sizing:border-box}html{-webkit-text-size-adjust:100%;scroll-padding-top:24px}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}body{margin:0;-webkit-font-smoothing:antialiased}
img{display:block;max-width:100%;height:auto}h1,h2,h3,p{margin:0}h1,h2,h3{text-wrap:balance}p{text-wrap:pretty}
.dold{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.hoppa{position:absolute;left:16px;top:-60px;z-index:20;padding:12px 18px;background:#1a1a12;color:#fff;border-radius:10px;font:600 16px system-ui,sans-serif}
.hoppa:focus{top:12px}:focus-visible{outline:3px solid currentColor;outline-offset:3px;border-radius:8px}[hidden]{display:none!important}`;

async function saljsida(app, mall, ik, bilder, sprak = "sv") {
  const fel = (t) => { throw new Error(`saljsidor/${app.slug}${sprak === "sv" ? "" : `.${sprak}`}.html: ${t}`); };
  const ord = SALJ_SPRAK[sprak];
  const perFil = new Map((app.bilder || []).map((x, i) => [x.fil, bilder[i]]));
  let kropp = mall
    .replace(/\{\{lankar\.(\w+)\}\}/g, (_, k) => app.lankar?.[k] || fel(`lankar.${k} saknas i json`))
    .replace(/src="ikon"/g, `src="${ik.src}" srcset="${ik.srcset}"`)
    .replace(/src="bild:([^"]+)"/g, (_, fil) => {
      const b = perFil.get(fil) || fel(`bilden ${fil} saknas i json`);
      return `src="${b.src}" srcset="${b.srcset}" width="${b.w}" height="${b.h}"`;
    })
    .replace(/<a ([^>]*?)href="(https?:\/\/[^"]+)"([^>]*)>([\s\S]*?)<\/a>/g,
      (_, fore, url, efter, inre) => `<a ${fore}href="${url}"${efter} target="_blank" rel="noopener">${inre}<span class="dold"> ${ord.nyttFonster}</span></a>`);
  const typsnitt = [...new Set([...mall.matchAll(/url\("(\/assets\/fonts\/[^"]+\.woff2)"\)/g)].map((m) => m[1]))].filter((f) => !/Italic/.test(f));
  const text = sprak === "sv" ? app : app.sprak[sprak];
  const titel = `${app.namn} · ${text.rad || fel(`sprak.${sprak}.rad saknas i json`)}`;
  const beskrivning = text.beskrivning || text.kort || fel(`sprak.${sprak}.beskrivning saknas i json`);
  const adress = `${app.adress}/${ord.mapp}`;
  // Finns sidan på flera språk pekar versionerna på varandra. Svenska är också x-default.
  const alla = app.sprak ? ["sv", ...Object.keys(app.sprak)] : [];
  const hreflang = alla.map((s) => `\n<link rel="alternate" hreflang="${s}" href="${app.adress}/${SALJ_SPRAK[s].mapp}">`).join("")
    + (alla.length ? `\n<link rel="alternate" hreflang="x-default" href="${app.adress}/">` : "");
  const ogSprak = alla.filter((s) => s !== sprak).map((s) => `\n<meta property="og:locale:alternate" content="${SALJ_SPRAK[s].locale}">`).join("");
  return `<!doctype html>
<html lang="${sprak}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titel)}</title>
<meta name="description" content="${esc(beskrivning)}">
<link rel="canonical" href="${adress}">${hreflang}
<meta property="og:type" content="website">
<meta property="og:locale" content="${ord.locale}">${ogSprak}
<meta property="og:title" content="${esc(titel)}">
<meta property="og:description" content="${esc(beskrivning)}">
<meta property="og:url" content="${adress}">
<meta property="og:image" content="${app.adress}${ik.png}">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="${esc(app.temafarg || "#F5F1E6")}">
<link rel="icon" href="${ik.png}" type="image/png">
<link rel="apple-touch-icon" href="${ik.png}">
${typsnitt.map((f) => `<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>`).join("\n")}
<style>${SALJ_BAS}</style>
</head>
<body>
<a class="hoppa" href="#innehall">${ord.hoppa}</a>
${kropp.trim()}
</body>
</html>
`;
}

// ── Övriga filer ───────────────────────────────────────────────────────────
async function sida404() {
  const kropp = `${await sidhuvud()}
<main id="innehall" class="saknas">
  <p class="ogon">404</p>
  <h1>Den här sidan finns inte</h1>
  <p>Appen kan ha bytt adress. Alla appar finns samlade på startsidan.</p>
  <p><a class="knapp knapp--mork" href="/">${await ikon("arrow-left")}<span>Till alla appar</span></a></p>
</main>
${await sidfot()}`;
  return sida({ titel: "Sidan finns inte · Critero appar", beskrivning: "Sidan finns inte.", sokvag: "/404.html", kropp });
}

// Delningsbilden för startsidan: ikonerna på husets ljusa botten.
async function delningsbild(appar) {
  const W = 1200, H = 630, S = 132, G = 28;
  const valda = appar.slice(0, 12);
  const kol = valda.length <= 8 ? 4 : 6;
  const rader = Math.ceil(valda.length / kol);
  const x0 = (W - (kol * S + (kol - 1) * G)) / 2;
  const y0 = 130 + (H - 130 - 70 - (rader * S + (rader - 1) * G)) / 2;
  const lager = await Promise.all(valda.map(async (a, i) => ({
    input: await sharp(path.join(BILDROT.get(a.slug), a.ikon)).resize(S, S).png().toBuffer(),
    left: Math.round(x0 + (i % kol) * (S + G)),
    top: Math.round(y0 + Math.floor(i / kol) * (S + G)),
  })));
  const text = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <text x="${W / 2}" y="96" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="46" font-weight="700" fill="#1A1A12">Små appar som gör en sak bra</text>
    <text x="${W / 2}" y="${H - 40}" text-anchor="middle" font-family="Menlo, monospace" font-size="24" fill="#4D4B3E">appar.critero.se</text></svg>`);
  await sharp({ create: { width: W, height: H, channels: 4, background: "#F5F1E6" } })
    .composite([...lager, { input: text, left: 0, top: 0 }])
    .png()
    .toFile(path.join(TMP, "delningsbild.png"));
}

// ── Bygget ─────────────────────────────────────────────────────────────────
async function bygg() {
  const start = Date.now();
  await rm(TMP, { recursive: true, force: true });
  await mkdir(TMP, { recursive: true });
  await cp(path.join(SRC, "assets"), path.join(TMP, "assets"), { recursive: true });
  await cp(path.join(SRC, "rot"), TMP, { recursive: true });
  // Spel som går att spela här på sajten: webbspel/<slug>/ är ett färdigt webbygge och hamnar på /<slug>/spela/.
  const spelmapp = path.join(ROT, "webbspel");
  if (await finns(spelmapp)) for (const d of await readdir(spelmapp, { withFileTypes: true })) if (d.isDirectory()) await cp(path.join(spelmapp, d.name), path.join(TMP, d.name, "spela"), { recursive: true });

  const allaAppar = await lasAppar();
  const appar = allaAppar.filter((a) => !a.salj);
  const salj = allaAppar.filter((a) => a.salj);
  const ikoner = {};
  const bilder = {};
  for (const app of allaAppar) {
    ikoner[app.slug] = await appikon(app);
    bilder[app.slug] = [];
    for (const x of app.bilder || []) {
      const enhet = x.enhet || "annat";
      bilder[app.slug].push({ ...(await bild(app.slug, x.fil, BREDD[enhet] || BREDD.annat)), enhet, text: x.text });
    }
  }

  const css = await readFile(path.join(SRC, "assets/css/site.css"));
  const cssv = hash(css).slice(0, 8);
  const skriv = async (rel, html) => {
    const fil = path.join(TMP, rel);
    await mkdir(path.dirname(fil), { recursive: true });
    await writeFile(fil, html.replaceAll("__CSS__", cssv));
  };

  // Startsidan ligger inte i roten: Vercel serverar en fil före en omskrivning, och då skulle
  // betalapparnas adresser (<app>.critero.se/) få startsidan. vercel.json skickar / hit.
  await skriv("startsida/index.html", await startsida(appar, salj, ikoner, bilder));
  for (const app of appar) await skriv(`${app.slug}/index.html`, await appsida(app, appar, ikoner, bilder));
  let oversatta = 0;
  for (const app of salj) {
    const mallfil = path.join(ROT, "saljsidor", `${app.slug}.html`);
    if (!(await finns(mallfil))) throw new Error(`saljappar/${app.slug}.json: säljsidan saljsidor/${app.slug}.html saknas`);
    const mall = await readFile(mallfil, "utf8");
    await skriv(`${app.slug}/index.html`, await saljsida(app, mall, ikoner[app.slug], bilder[app.slug]));
    for (const sprak of Object.keys(app.sprak || {})) {
      const namn = `saljsidor/${app.slug}.${sprak}.html`;
      if (!SALJ_SPRAK[sprak]) throw new Error(`saljappar/${app.slug}.json: språket "${sprak}" finns inte i SALJ_SPRAK`);
      if (!(await finns(path.join(ROT, namn)))) throw new Error(`saljappar/${app.slug}.json: säljsidan ${namn} saknas`);
      const del = (re, vad) => mall.match(re)?.[0] || (() => { throw new Error(`saljsidor/${app.slug}.html: ${vad} saknas`); })();
      const oversatt = (await readFile(path.join(ROT, namn), "utf8"))
        .replace("{{stil}}", () => del(/<style>[\s\S]*?<\/style>/, "<style>"))
        .replace("{{skript}}", () => del(/<script>[\s\S]*?<\/script>/, "<script>"));
      await skriv(`${app.slug}/${SALJ_SPRAK[sprak].mapp}index.html`, await saljsida(app, oversatt, ikoner[app.slug], bilder[app.slug], sprak));
      oversatta++;
    }
  }
  await skriv("404.html", await sida404());
  await delningsbild(appar);

  const idag = new Date().toISOString().slice(0, 10);
  const urls = ["/", ...appar.map((a) => `/${a.slug}/`)];
  await writeFile(path.join(TMP, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SAJT}${u}</loc><lastmod>${idag}</lastmod></url>`).join("\n")}
</urlset>
`);

  await rm(SLUT, { recursive: true, force: true });
  await rename(TMP, SLUT);
  console.log(`Byggt: ${appar.length} appar och ${salj.length} betalappar, ${urls.length + salj.length + oversatta} sidor på ${((Date.now() - start) / 1000).toFixed(1)} s → ${path.relative(ROT, SLUT)}/${VISA_UTKAST ? " (med utkast)" : ""}`);
}

bygg().catch(async (e) => {
  await rm(TMP, { recursive: true, force: true });
  console.error(e.message || e);
  process.exit(1);
});
