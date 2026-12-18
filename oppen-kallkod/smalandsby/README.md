# Smålandsby

En mysdeckare med logikpussel i en småländsk by, för iPhone. Mer om spelet och länken till App Store finns på [appar.critero.se/smalandsby](https://appar.critero.se/smalandsby/).

Varje fall är ett logikpussel. Du läser vad byborna säger, kryssar och bockar i dina anteckningar och drar slutsatser tills bara en förklaring återstår. Sedan pekar du ut vem som gjorde det, var och med vad.

## Kom igång

Du behöver Node.js. Spelet går att köra i webbläsaren medan du bygger:

```bash
npm install
npm run dev
```

Öppna sedan http://localhost:5196.

## Kommandon

| Kommando | Vad det gör |
|---|---|
| `npm run dev` | Utvecklingsserver på port 5196 |
| `npm test` | Kör proven i `tests/` |
| `npm run typecheck` | Kontrollerar typerna |
| `npm run build` | Bygger till `dist/` |
| `./scripts/ios-sim.sh` | Bygger iPhone-appen med Tauri och startar den i simulatorn (kräver Xcode) |

Spelet är skrivet i TypeScript med Vite, och iPhone-appen byggs med Tauri. Typsnitten Fraunces och Nunito hämtas som npm-paket.

## Öppen källkod

Koden får du använda, ändra och dela enligt MIT-licensen i `LICENSE`. Gör du en egen version, ge den ett eget namn och en egen ikon så att ingen blandar ihop den med originalet.

Repot uppdateras när en ny version av spelet släpps. Hittar du ett fel kan du öppna ett ärende här eller mejla kontakt@criteroconsulting.se.
