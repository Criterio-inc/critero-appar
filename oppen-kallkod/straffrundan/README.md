# Straffrundan

Ett indiespel om skidskytte med en twist av nordisk hemslöjd. Åkarna är stickade, granarna är av filt och snön är bomull. Spela det på [appar.critero.se/straffrundan](https://appar.critero.se/straffrundan/).

Du är Ellen Ölberg och kör sprint, jaktstart eller masstart på elva banor, från Östersund till Antholz. Kör du för hårt fylls benen med mjölksyra, och pulsen följer med in på skjutvallen. Varje bom kostar en straffrunda.

## Kom igång

Du behöver Node.js.

```bash
npm install
npm run dev
```

Öppna sedan http://localhost:5202.

## Kommandon

| Kommando | Vad det gör |
|---|---|
| `npm run dev` | Utvecklingsserver på port 5202 |
| `npm test` | Kör regelproven på alla banor. `BANA=otepaa npm test` tar bara en |
| `npm run build` | Bygger till `dist/` |
| `npm run prov` | Spelar med riktiga tangenter och mus i Chrome |
| `npm run bench` | Mäter hur snabbt spelet ritar i Chrome |
| `./scripts/ios.sh sim` | Bygger iPhone-appen med Tauri och startar den i simulatorn (kräver Xcode, XcodeGen och Rust) |

Ska du bygga för en riktig telefon byter du Apple-teamet och app-id:t i `src-tauri` mot dina egna.

## Så hänger koden ihop

| Mapp | Innehåll |
|---|---|
| `src/game` | Reglerna: åkaren, loppet, klungan, siktet och vinden. Ingen grafik, så allt går att prova i Node |
| `src/game/banor` | De elva banornas spår |
| `src/garn` | Den stickade världen, maska för maska |
| `src/garn/orter` | Vad som är speciellt för varje ort |
| `src/audio` | Alla ljud, som räknas fram i koden medan du spelar |
| `src/ui` | Mätarna, menyn och texterna på svenska och engelska |
| `stilprov`, `figurprov` | Försök från början av bygget, används inte i spelet |

Vill du göra en egen bana är `src/game/banor/ostersund.js` och `src/garn/orter/ostersund.js` ett bra ställe att börja på. Spelet är skrivet i JavaScript med three.js och Vite.

## Öppen källkod

Koden får du använda, ändra och dela enligt MIT-licensen i `LICENSE`. Det här har egna villkor:

- Tio av banorna är ritade efter kartdata från © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) (ODbL). Källan ska stå kvar i spelet.
- Typsnittet Sofia Sans Condensed hämtas som npm-paket och har licensen SIL Open Font License 1.1.
- Kropparna i `stilprov` kommer från MakeHuman (CC0).

Hela listan finns i [KALLOR.md](KALLOR.md). Gör du en egen version, ge den ett eget namn och en egen ikon så att ingen blandar ihop den med originalet.

Repot uppdateras när en ny version av spelet släpps. Hittar du ett fel kan du öppna ett ärende här eller mejla kontakt@criteroconsulting.se.
