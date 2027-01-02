# CLAUDE.md – appar.critero.se

Statisk sajt som presenterar Pär Levanders fria appar och spel. Byggs med `node verktyg/bygg.mjs` ur `appar/*.json` och `bilder/<slug>/`. Läs README.md först.

## Regler

- **En källa per app.** All text och alla länkar för en fri app ligger i `appar/<slug>.json`. Skriv aldrig appspecifik text i bygg.mjs eller mallarna. Betalapparna är undantaget, se nedan.
- **Hitta inte på.** Texter, funktioner, krav och integritetsuppgifter hämtas ur appens eget repo (App Store-texter, README, integritetspolicy). Saknas något: lämna fältet tomt hellre än att gissa. Inga påhittade omdömen eller användarsiffror.
- **Källkod.** `kallkod.publik: true` bara när repot är publikt på GitHub (`gh api repos/Criterio-inc/<repo> --jq .visibility`). Innan dess visar sidan "Källkoden kommer". `kallkod.sluten: true` används när Pär inte har sagt att koden ska bli öppen: då lovar sidan ingenting och visar bara vad appen är byggd med (`snartText` är texten där). Gör aldrig ett repo publikt utan Pärs ja. Appar med privat arbetsrepo får en öppen kopia, `Criterio-inc/<repo>-open`, med bara senaste commit och Critero Consulting AB som författare: `node verktyg/oppen-kallkod.mjs <slug>` bygger kopian för granskning och `--publicera` skapar eller uppdaterar repot. Licens och README-tillägg ligger i `oppen-kallkod/`.
- **Utkast.** Appar som inte är godkända för publik visning ligger i `utkast/` (gitignorerad) och byggs bara med `UTKAST=1` (dev-servern). Flytta en app till `appar/` och `bilder/` först när Pär har sagt ja.
- **Interna anteckningar** om apparna ligger i `docs/underlag/` (gitignorerad) och får aldrig kopieras in i `appar/*.json`.
- **Betalapparna** (Everfolio, Växtbörsen, Sparkboard, Romanförfattaren) har egna säljsidor i appens egen stil, byggda efter mock-upen med appens typsnitt och färger. Sidans text, stil och skript ligger i `saljsidor/<slug>.html`. `saljappar/<slug>.json` har bara namn, adress, beskrivning (för sökmotorer och delning), `temafarg`, bilder och länkar. I mallen skrivs `src="ikon"`, `src="bild:<fil>"` och `{{lankar.<namn>}}`, och bygget fyller i dem ur json-filen och stoppar om något saknas. Säljsidorna har ingen källkodsdel och ingen GitHub-länk, bara ljust läge, och sidfoten länkar till appar.critero.se. De ingår inte bland de fria apparna, räknas inte och ligger inte i sitemap, men visas för sig längst ned på startsidan under rubriken Större appar, som beskriver dem som mer avancerade appar med AI, med länk till sin egen adress. Varje sida bor på `adress` (`https://<slug>.critero.se`). `vercel.json` skickar den adressens startsida till `/<slug>/`, och domänen läggs till i Vercel-projektet med en CNAME hos One.com. En säljsida kan också finnas på engelska (i dag Sparkboard, på `https://sparkboard.critero.se/en/`): `sprak.en` i json-filen har rubrikrad och beskrivning, `saljsidor/<slug>.en.html` har den engelska texten och hämtar stil och skript ur den svenska filen med `{{stil}}` och `{{skript}}`, och `vercel.json` skickar adressens `/en/` till `/<slug>/en/`. Svenska är standard och besökaren väljer själv. Ändra alltid båda språken samtidigt, och lägg aldrig text i skriptet. Priser, funktioner och påståenden kontrolleras mot appens repo innan de skrivs in eller ändras.
- **Språk.** Naturlig svenska enligt skillen naturlig-svenska: inga tankstreck som klister, rubriker med versal bara först, svensk typografi.
- **Externa länkar** öppnas i nytt fönster med en dold text "(öppnas i nytt fönster)". Använd hjälparen `extern()` i bygg.mjs.
- **Inga externa värdar för typsnitt eller skript.** Typsnitten ligger i `src/assets/fonts`. Ingen spårning.
- **Design.** Husets formspråk från criteroconsulting.se (Space Grotesk, JetBrains Mono, sand och skogsgrönt #2E5A45, inget blått). Gäller allt utom betalapparnas säljsidor. Varje appsida får sin accent ur `accent` i json-filen, och textfärgen på accentknappar räknas fram för kontrast. Orange är bara dekor.
- **Ljust och mörkt läge.** Alla färger ligger som `light-dark()`-värden i `:root` i site.css. Skriv aldrig en hårdkodad färg i en regel, lägg till ett värde i `:root` i stället. Knappen i sidhuvudet sparar valet i localStorage (`src/assets/js/tema.js`).
- **Ikoner.** Phosphor (`@phosphor-icons/core`, MIT). I json-filerna anges Phosphors namn, t.ex. `"ikon": "magnifying-glass"`; funktioner och integritet ritas i tvåton, knappar i fet linje. Namnen finns på phosphoricons.com.
- **Tillgänglighet.** Klickytor minst 44 px, synlig fokusmarkering, alt-text på skärmbilder (fältet `text`), `prefers-reduced-motion` respekteras.
- **Nya Mac-versioner.** En app som laddas ned som dmg har `release.repo` och `release.fil` i sin json-fil. Ändra aldrig `version` eller `lankar.nedladdning` för hand för en sådan app. Släpp med `node verktyg/slapp.mjs <slug> <dmg> <version>`, som skapar GitHub-releasen och pushar json-filen, eller för in en befintlig release med `node verktyg/slapp.mjs <slug>`. Har appen en öppen kopia (`<repo>-open`), kör `node verktyg/oppen-kallkod.mjs <slug> --publicera` först så att koden stämmer med bygget. Har appen en webbversion på criteroconsulting.se/spel (`lankar.webb`) bygger slapp.mjs om den efter släppet; `--utan-webb` hoppar över den och `--bara-webb` bygger bara om webbversionen. Verktyget öppnar dmg:n och vägrar den om datorns användarnamn står i någon fil, oftast som sökvägar från bygget. Rätta bygget (för Xcode-appar `strip -S -x` före signeringen, som i Hyllans `scripts/bygg.sh`) i stället för att gå runt kontrollen. Den gäller bara när dmg:n anges, inte när en redan skapad release förs in. Releasen och webbversionen blir publika direkt, så kör aldrig verktyget med `--ja` utan Pärs ja till just den versionen. Repot måste vara publikt.

## Bygga och titta

```bash
npm run dev    # http://localhost:4330, bygger om vid ändringar
npm run bygg   # dist/
```

## Publicering

Vercel-projektet bygger från `main`. Pusha bara när Pär har sagt ja.
