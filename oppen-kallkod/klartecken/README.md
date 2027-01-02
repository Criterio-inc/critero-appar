# SSG: Klartecken

Ett taktiskt spel i första person på fem svenska platser. Du tar dig in, hittar gisslan och får alla i säkerhet. Spela det på [appar.critero.se/klartecken](https://appar.critero.se/klartecken/), på en dator med tangentbord och mus.

Vakterna går sina rundor, hör steg och letar efter dig om de blir misstänksamma. Hinner någon slå larm kommer fler in utifrån. De och gisslan får nya platser varje gång du börjar ett uppdrag. Spelet och alla personer i det är påhittade och har ingen koppling till Försvarsmakten.

## Kom igång

Du behöver Node.js.

```bash
npm install
npm run dev
```

Öppna sedan http://localhost:5203.

## Kommandon

| Kommando | Vad det gör |
|---|---|
| `npm run dev` | Utvecklingsserver på port 5203 |
| `npm test` | Kör regelproven i `webb/prov` |
| `npm run build` | Bygger till `webb/dist` |
| `npm run webb:fil` | Gör hela spelet till en enda html-fil |
| `node webb/prov/svarighet-banor.mjs vinterskar` | Låter en robot spela en bana många gånger och visar hur det går |
| `node tools/webb/live.mjs` | Spelar med riktiga tangenter och mus i Chrome, medan `npm run dev` är igång |

Skripten i `tools/webb` letar efter Chrome där programmet ligger på en Mac. Ändra sökvägen om du kör något annat.

## Så hänger koden ihop

| Mapp | Innehåll |
|---|---|
| `webb/src/regler` | Reglerna: rörelse, vakter, sikt, skott och placering. Ingen grafik, så allt går att prova i Node |
| `webb/src/banor` | En fil per bana, med uppgift, lägesbild och vilka rum folk kan vara i |
| `webb/src/bild` | Grafiken i three.js |
| `webb/src/ljud.js` | Ljudet, placerat i rummet |
| `webb/public` | Modeller, ytor, färdigräknat ljus, rörelser och ljud |
| `spel/skuggare` | Ytor som is, skärmar och klippor, skrivna i Godot och översatta till webben när spelet startar |

Banorna och figurerna är byggda i Blender och Godot. Här ligger de som färdiga filer för webben, och källfilerna till dem ingår inte i repot. När det står Mac-spelet i en kommentar är det den versionen som menas.

Musiken är gjord med Suno och ingår inte heller. Lägger du en egen slinga i `webb/public/l/musik.mp3` spelas den i menyn. Under uppdragen spelas `lugn.mp3` och `strid.mp3` i samma mapp, om båda finns.

## Öppen källkod

Koden får du använda, ändra och dela enligt MIT-licensen i `LICENSE`. Det här har egna villkor:

- Rörelserna i `webb/public/f/ror.pak` bygger på [100STYLE](https://www.ianxmason.com/100style/) av Ian Mason, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), bearbetade. Hans namn ska stå kvar i spelet.
- Ytor och föremål kommer från Poly Haven, och figurernas kroppar, ansikten och hår från MakeHuman. Båda är CC0.
- Typsnittet Sofia Sans Condensed har licensen SIL Open Font License 1.1, som ligger i `webb/public/b/typsnitt-licens.txt`.

Mer om varje del finns i [KALLOR.md](KALLOR.md). Gör du en egen version, ge den ett eget namn och en egen ikon så att ingen blandar ihop den med originalet.

Repot uppdateras när en ny version av spelet släpps. Hittar du ett fel kan du öppna ett ärende här eller mejla kontakt@criteroconsulting.se.
