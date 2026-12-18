# Vida

Ett flygspel över raviner och berg, i en värld som aldrig tar slut. Spela i webbläsaren på [criteroconsulting.se/spel/vida](https://www.criteroconsulting.se/spel/vida/) och läs mer på [appar.critero.se/vida](https://appar.critero.se/vida/).

Du flyger ett litet plan över raviner, dyner, skogar, snöberg, städer och hav, i vind, termik och fallvindar. Det finns inga uppdrag. Spelet styrs med tangentbordet.

## Kom igång

Du behöver Node.js.

```bash
npm install
npm run dev
```

Öppna sedan http://localhost:5195.

## Kommandon

| Kommando | Vad det gör |
|---|---|
| `npm run dev` | Utvecklingsserver på port 5195 |
| `npm test` | Kör proven i `tests/` |
| `npm run bench` | Mäter bildfrekvensen |
| `npm run build` | Bygger till `dist/` |
| `npm run app` | Bygger en Mac-app med Tauri |

Världen ritas med three.js och terrängen räknas fram med simplex-noise.

## Öppen källkod

Koden får du använda, ändra och dela enligt MIT-licensen i `LICENSE`. Gör du en egen version, ge den ett eget namn och en egen ikon så att ingen blandar ihop den med originalet.

Repot uppdateras när en ny version av spelet släpps. Hittar du ett fel kan du öppna ett ärende här eller mejla kontakt@criteroconsulting.se.
