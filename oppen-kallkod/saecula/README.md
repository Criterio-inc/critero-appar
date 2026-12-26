# Saecula

Saecula är ett historiskt strategispel för Mac och webbläsare. Du leder ett av 235 riken i Europa, Nordafrika och Främre Orienten från den 1 januari 1444 och framåt, i realtid med paus. Ekonomi, diplomati, krig, religion och inrikespolitik hänger ihop, och de andra rikena driver sina egna intressen även när du väntar. Kungar åldras, får barn och dör, unioner spricker, och vid varje nyår skrivs en årsbok om hur det gick.

Spelet utvecklas fortfarande. Svenska är förstaspråk och engelska finns som alternativ. Det har ingen server, inget konto och ingen telemetri, och kampanjerna sparas lokalt i webbläsaren eller appen.

Den färdiga Mac-appen finns på [appar.critero.se/saecula](https://appar.critero.se/saecula/), och spelet går att prova direkt i webbläsaren på [criteroconsulting.se/spel/saecula](https://www.criteroconsulting.se/spel/saecula/).

## Köra spelet ur källkoden

Du behöver Node.js 24 och npm. Första installationen hämtar paket från internet, sedan körs allt lokalt.

```sh
npm ci
npm run dev
```

Öppna adressen som Vite skriver ut, normalt `http://127.0.0.1:5173`, och välj **Guidad start** eller **Ny kampanj**.

```sh
npm run check          # typkontroll
npm run test           # spelmotorn och datat
npm run validate:data  # konfiguration och språktabeller
npm run build          # bygger spelet till dist/
```

Mac-appen byggs med Tauri ur `src-tauri/`. Signeringen och notariseringen i `tools/release-mac.mjs` är skrivna för vårt eget certifikat och behöver bytas mot ditt.

## Hur koden hänger ihop

Spelreglerna är ren TypeScript och körs i en Web Worker. Gränssnittet är React med Zustand och visar bara tillståndet och skickar kommandon. Kartan ritas med PixiJS och WebGL. Speldatan ligger som JSON i `data/` och kontrolleras med zod. `GAME_DESIGN.md` och `ARCHITECTURE.md` beskriver spelet och koden närmare, och `DATA_SOURCES.md` redovisar källorna och osäkerheten i den historiska datan. Arbetsrapporterna från bygget följer inte med, så några hänvisningar i de filerna pekar på dokument som inte finns här.

## Licenser

Spelets egen kod, text och data delas under MIT-licensen i `LICENSE`. Det som kommer från andra har sina egna villkor, och `CREDITS.md` listar dem:

- Kartunderlaget kommer från Natural Earth, som är fritt (public domain).
- Porträtten och de flesta ljudeffekterna är uträknade i spelets egen kod.
- Riksvapnen i `public/art/heraldry/` kommer från Wikimedia Commons och har var sin licens, en del med krav på erkännande och lika delning.
- Programbiblioteken har sina licenstexter i `public/THIRD_PARTY_NOTICES.txt`.

Musiken följer inte med. Den är gjord med Sunos gratisplan, som inte tillåter att den delas vidare under en öppen licens. Spelet fungerar utan den, och ljudeffekterna finns kvar.

Gör du en egen version, ge den ett eget namn och en egen ikon så att ingen blandar ihop den med originalet. Repot uppdateras när en ny version släpps. Hittar du ett fel kan du öppna ett ärende här eller mejla kontakt@criteroconsulting.se.
