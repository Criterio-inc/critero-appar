# CLAUDE.md – appar.critero.se

Statisk sajt som presenterar Pär Levanders fria appar och spel. Byggs med `node verktyg/bygg.mjs` ur `appar/*.json` och `bilder/<slug>/`. Läs README.md först.

## Regler

- **En källa per app.** All text och alla länkar för en app ligger i `appar/<slug>.json`. Skriv aldrig appspecifik text i bygg.mjs eller mallarna.
- **Hitta inte på.** Texter, funktioner, krav och integritetsuppgifter hämtas ur appens eget repo (App Store-texter, README, integritetspolicy). Saknas något: lämna fältet tomt hellre än att gissa. Inga påhittade omdömen eller användarsiffror.
- **Källkod.** `kallkod.publik: true` bara när repot är publikt på GitHub (`gh api repos/Criterio-inc/<repo> --jq .visibility`). Innan dess visar sidan "Källkoden kommer". Gör aldrig ett repo publikt utan Pärs ja.
- **Utkast.** Appar som inte är godkända för publik visning ligger i `utkast/` (gitignorerad) och byggs bara med `UTKAST=1` (dev-servern). Flytta en app till `appar/` och `bilder/` först när Pär har sagt ja.
- **Interna anteckningar** om apparna ligger i `docs/underlag/` (gitignorerad) och får aldrig kopieras in i `appar/*.json`.
- **Betalapparna hör inte hit.** Everfolio, Växtbörsen, Sparkboard och Romanförfattaren har egna säljsidor på `[app].critero.se` och ska inte finnas i översikten.
- **Språk.** Naturlig svenska enligt skillen naturlig-svenska: inga tankstreck som klister, rubriker med versal bara först, svensk typografi.
- **Externa länkar** öppnas i nytt fönster med en dold text "(öppnas i nytt fönster)". Använd hjälparen `extern()` i bygg.mjs.
- **Inga externa värdar för typsnitt eller skript.** Typsnitten ligger i `src/assets/fonts`. Ingen spårning.
- **Design.** Husets formspråk från criteroconsulting.se (Space Grotesk, JetBrains Mono, sand och blågrönt). Varje appsida får sin accent ur `accent` i json-filen, och textfärgen på accentknappar räknas fram för kontrast. Orange är bara dekor.
- **Tillgänglighet.** Klickytor minst 44 px, synlig fokusmarkering, alt-text på skärmbilder (fältet `text`), `prefers-reduced-motion` respekteras.

## Bygga och titta

```bash
npm run dev    # http://localhost:4330, bygger om vid ändringar
npm run bygg   # dist/
```

## Publicering

Vercel-projektet bygger från `main`. Pusha bara när Pär har sagt ja.
