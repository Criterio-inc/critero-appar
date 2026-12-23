# Vidvinge

Ett flygspel över raviner och berg, i en värld som aldrig tar slut. Spela i webbläsaren på [criteroconsulting.se/spel/vidvinge](https://www.criteroconsulting.se/spel/vidvinge/) och läs mer på [appar.critero.se/vidvinge](https://appar.critero.se/vidvinge/).

Du flyger ett litet plan över raviner, dyner, skogar, snöberg, städer och hav, i vind, termik och fallvindar. Spelet hette Vida till och med version 1.2.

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
