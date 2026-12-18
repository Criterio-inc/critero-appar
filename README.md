# appar.critero.se

Här finns alla appar och spel som Pär Levander har byggt tillsammans med Claude, för iPhone, iPad, Mac och webben. Allt är gratis. Varje app ska få ett publikt repo så att vem som helst kan bygga en egen variant.

Sajten består bara av statiska sidor. Ett litet Node-skript bygger dem ur en json-fil per app, och Vercel publicerar resultatet.

## Så hänger det ihop

```
appar/<slug>.json      En fil per app: texter, länkar, bilder, källkod
bilder/<slug>/         Ikon (1024 px) och skärmbilder i full storlek
src/assets/            Stilmall, typsnitt (på sajten själv) och filterskriptet
src/rot/               Filer som läggs i roten: favicon, robots.txt
verktyg/bygg.mjs       Bygger dist/ ur allt ovan
verktyg/dev.mjs        Lokal server som bygger om när något ändras
```

Bygget gör om bilderna till webp i några bredder och cachar dem i `.bildcache/`. Sidorna, sitemap och delningsbilden skapas på nytt varje gång.

## Kom igång

```bash
npm install
npm run dev      # http://localhost:4330
npm run bygg     # skriver dist/
```

## Lägga till en app

1. Skapa `appar/<slug>.json`. Kopiera en befintlig fil och byt innehållet.
2. Lägg ikonen och skärmbilderna i `bilder/<slug>/`.
3. Kör `npm run dev` och titta på `/<slug>/`.

Fält som måste finnas: `slug`, `namn`, `rad`, `kort`, `plattformar`, `kategorier` (iphone, mac, webb, spel), `ikon` och `status` (appstore, mac, webb, ny). Allt annat är valfritt, och sektioner utan innehåll syns inte.

`kallkod.publik` sätts till `true` först när repot verkligen är publikt. Innan dess visar sidan att källkoden kommer.

Appar som inte är klara att visas ligger i `utkast/appar/` och `utkast/bilder/`. Mappen följer inte med till GitHub, och den läses bara av den lokala förhandsvisningen (`npm run dev`). När en app ska ut flyttas dess json till `appar/` och bilderna till `bilder/`.

## Publicering

Vercel kör `npm run bygg` och publicerar `dist/` (se `vercel.json`). Domänen appar.critero.se pekas hit med en CNAME hos One.com.

## Licens

Koden för sajten är MIT-licensierad. Apparnas namn, ikoner och skärmbilder tillhör respektive app.
