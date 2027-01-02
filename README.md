# appar.critero.se

Här finns alla appar och spel som Pär Levander har byggt tillsammans med Claude, för iPhone, iPad, Mac och webben. Allt är gratis. Varje app ska få ett publikt repo så att vem som helst kan bygga en egen variant.

Sajten består bara av statiska sidor. Ett litet Node-skript bygger dem ur en json-fil per app, och Vercel publicerar resultatet.

## Så hänger det ihop

```
appar/<slug>.json      En fil per app: texter, länkar, bilder, källkod
saljappar/<slug>.json  Betalapparna: adress, bilder och länkar
saljsidor/<slug>.html  Betalapparnas säljsidor i appens egen stil, på <app>.critero.se
bilder/<slug>/         Ikon (1024 px) och skärmbilder i full storlek
webbspel/<slug>/       Färdigt webbygge av ett spel, hamnar på /<slug>/spela/ (omfattas inte av sajtens licens)
src/assets/            Stilmall, typsnitt (på sajten själv) och filterskriptet
src/rot/               Filer som läggs i roten: favicon, robots.txt
verktyg/bygg.mjs       Bygger dist/ ur allt ovan
verktyg/dev.mjs        Lokal server som bygger om när något ändras
verktyg/slapp.mjs      Släpper en ny Mac-version på GitHub och för in den på sajten
```

Bygget gör om bilderna till webp i några bredder och cachar dem i `.bildcache/`. Sidorna, sitemap och delningsbilden skapas på nytt varje gång.

## Betalapparnas säljsidor

Everfolio, Växtbörsen, Sparkboard och Romanförfattaren kostar pengar och har egna säljsidor med appens egna typsnitt och färger. Varje sida skrivs för hand i `saljsidor/<slug>.html` (stil, innehåll och ett litet skript för demorna), och bygget lägger till sidhuvudet, bilderna och länkarna ur `saljappar/<slug>.json`. Sparkboards sida finns också på engelska, på `/en/`, med texten i `saljsidor/sparkboard.en.html`. Typsnitten ligger i `src/assets/fonts` tillsammans med sina licenser.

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

## Släppa en ny Mac-version

En app som laddas ned som dmg har `"release": { "repo": "Criterio-inc/<repo>", "fil": "<Filnamn>" }` i sin json-fil. Repot måste vara publikt. När appens eget release-skript har byggt och notariserat dmg:n:

```bash
node verktyg/slapp.mjs toytorque ~/Desktop/ToyTorque-1.1.0.dmg 1.1.0
```

Verktyget visar vad som ska hända och frågar innan det skapar releasen `v1.1.0` med filen `ToyTorque-1.1.0.dmg`. Sedan skriver det in versionen och nedladdningslänken i `appar/toytorque.json`, committar bara den filen och pushar. Pushen får Vercel att bygga om sajten.

Har releasen redan skapats på annat sätt räcker `node verktyg/slapp.mjs <slug>`. Då förs den senaste releasen in på sajten. `--torr` visar vad som skulle hända utan att ändra något.

Har appen en öppen kopia (`<repo>-open`), uppdatera den först med `node verktyg/oppen-kallkod.mjs <slug> --publicera`, eftersom releasens tagg sätts på kopians huvudgren.

Spel med en webbversion på criteroconsulting.se/spel (`"webb": "https://www.criteroconsulting.se/spel/<namn>/"` i `lankar`) byggs om efter släppet med `verktyg/spel.mjs` i `~/Projects/criteroconsulting-webb`, från spelets main som den ligger på GitHub. Bygget lånar spelets `node_modules`, så `npm install` måste vara körd i spelets mapp. `--utan-webb` hoppar över steget och `node verktyg/slapp.mjs <slug> --bara-webb` bygger bara om webbversionen. Går webbsteget fel är releasen och sajten ändå klara.

## Publicering

Vercel kör `npm run bygg` och publicerar `dist/` (se `vercel.json`). Domänen appar.critero.se pekas hit med en CNAME hos One.com, och betalapparnas underdomäner likaså. Startsidan byggs till `startsida/` och nås via en omskrivning i `vercel.json`, eftersom Vercel annars serverar rotens index.html även på underdomänerna.

## Licens

Koden för sajten är MIT-licensierad. Apparnas namn, ikoner och skärmbilder tillhör respektive app.
