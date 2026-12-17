# Calorieteller

Een app voor op de gsm om je gewicht, BMI en calorieën bij te houden. Ze werkt zonder account, en je gegevens blijven op je eigen gsm. Peter en Isabelle gebruiken elk dezelfde link op hun eigen gsm; jullie gegevens staan dus los van elkaar.

## Bestanden

| Bestand | Wat |
|---|---|
| `index.html` | De volledige app |
| `voeding.js` | Ingebouwde lijst van 183 gewone voedingsmiddelen (kcal per 100 g en portiegewichten) |
| `gerechten.js` | Extra: 21 kant-en-klare gerechten en 10 rauwe ingrediënten uit dezelfde USDA-tabel |
| `macros.js` | Proteïne, koolhydraten en vet per 100 g voor alle producten uit `voeding.js` en `gerechten.js` (zelfde USDA-tabel) |
| `manifest.webmanifest`, `icon*.png`, `icon.svg` | Naam en icoon voor het startscherm |
| `sw.js` | Zorgt dat de app ook zonder internet opent |

## Online zetten (eenmalig, gratis) met GitHub Pages

1. Maak een gratis account op github.com.
2. Klik op **New repository**, geef het bv. de naam `calorieteller` en kies **Public**.
3. Klik op **uploading an existing file** en sleep alle bestanden uit deze map erin (niet de map `.claude`). Klik daarna op **Commit changes**.
4. Ga naar **Settings → Pages**. Kies bij *Branch* `main` en `/ (root)` en klik op **Save**.
5. Na een minuutje staat de app op `https://<jouw-gebruikersnaam>.github.io/calorieteller/`.

De link is openbaar, maar zonder gegevens: wat je invult, blijft op je eigen gsm.

## Op de gsm zetten

Open de link en zet de app op je startscherm:
- **Android (Chrome):** menu ⋮ → *Toevoegen aan startscherm* of *App installeren*.
- **iPhone (Safari):** deelknop → *Zet op beginscherm*.

Open de app daarna altijd via het icoon. Op een iPhone kan Safari de gegevens van een gewone website wissen als je die een tijd niet gebruikt; een app op het beginscherm heeft daar minder last van.

## Dagelijks gebruik

- **Gewicht:** elke ochtend in het tabblad ⚖️ Gewicht. Je BMI staat altijd bovenaan. Je ziet er ook hoeveel je gemiddeld per week afvalt sinds je startdatum, naast je geplande tempo (vanaf één week na de start).
- **Eten:** via *＋ Eten of drinken toevoegen*. Druk op 🎤 en zeg alles in één keer, bv. "2 boterhammen met kaas, een koffie met melk en een appel" (of typ het en druk op Enter). De app kiest zelf de producten en porties en toont een **controlelijst**. Tik op een regel om de hoeveelheid of het product aan te passen, en daarna op *Alles toevoegen*. Wat je aanpast, onthoudt de app: kies je één keer Gouda met 20 g per snee, dan wordt "kaas" voortaan meteen Gouda van 20 g.
  - **Gewone voeding** (brood, kaas, fruit, groenten, vlees, dranken …) zit in de ingebouwde basislijst, met porties zoals *1 snee*, *1 middelgroot* of *glas 200 ml*. Voor producten zonder vaste portie (vlees, rijst, pasta …) kies je het gewicht.
  - **Verpakte producten:** scan de **barcode** (▥) of tik de cijfers onder de barcode in. De app herkent aan de naam wat voor product het is en geeft passende porties: *sneetje* bij kaas, vleeswaren en brood, *op 1 boterham* bij boter en choco, *potje* bij yoghurt, *eetlepel* bij sauzen. Die grammen zijn schattingen (±). Vul één keer in hoeveel sneetjes of stuks er in de verpakking zitten, dan rekent de app het juiste gewicht per sneetje uit en onthoudt ze dat. Scan je hetzelfde product opnieuw, dan staat je vorige hoeveelheid al klaar.
  - **Speciaalbier of wijn** die niet in de lijst staat: kies *🍺 Bier of wijn: berekenen via alcohol%*. Je geeft het alcoholpercentage en de hoeveelheid in (en eventueel de koolhydraten van het etiket), en de app berekent de kcal. Een Duvel van 8,5% en 33 cl geeft zo 153 kcal uit de alcohol alleen; de suikers komen daar nog bij.
  - **In de controlelijst** staan onder elk product knoppen met andere soorten (bv. *Wit brood*, *Roggebrood* bij een boterham; andere kazen bij kaas). Tik erop om te wisselen; de app onthoudt je keuze voor de volgende keer, maar toont de andere soorten altijd.
  - **In de controlelijst** pas je de hoeveelheid aan met − / + of een portieknop (bv. *kom*, *25 cl*, *1 eetlepel*). Twijfelt de app (bv. "soep"), dan toont ze keuzeknoppen. Wat je kiest, onthoudt ze voor dat woord.
  - **Dranken** hebben snelknoppen 15 · 20 · 25 · 33 · 50 cl. Maten zoals "kom soep", "glas wijn" of "2 tassen koffie" begrijpt de app ook.
  - **Eigen gerecht** (bv. stoofvlees): kies *🍲 Eigen gerecht samenstellen*, geef een naam en het aantal porties, en zeg de ingrediënten van de hele pot ("1 kg rundvlees, 2 uien, 33 cl bier"). Daarna volstaat "stoofvlees".
  - Staat iets er niet in, geef dan de kcal één keer zelf in (*✏️ Zelf kcal ingeven*). Standaard rekent de app via het etiket: kcal per 100 g × hoeveel per keer × aantal. Hoeveel per keer kies je met een knop (koffielepel, eetlepel, potje, schaaltje, kom, bord, 15–50 cl of een gewicht) of je typt het zelf (bv. 3 sneetjes kalkoengebraad van 15 g: 15 en aantal 3). Je kunt er ook de proteïne per 100 g van het etiket bij invullen. Wil je liever één totaal per stuk ingeven, kies dan *Totaal per stuk/portie*. Weet je de kcal niet, tik dan op *💬 Vraag het aan de Claude-app*: de vraag gaat via het deelmenu naar de Claude-app (of wordt gekopieerd), en het antwoord vul je in de rekenhulp in.
  - **Foto van je eten:** tik op *📷 Foto van je eten → Claude schat het* en neem een foto. Tik daarna op *📤 Stuur naar de Claude-app* en kies Claude in het deelmenu: de foto gaat met een vaste vraag naar de Claude-app (gratis). Die tweede tik is nodig omdat de browser het deelmenu enkel na een tik laat openen. Claude antwoordt met regels zoals `[Spaghetti bolognese; 350; 480; 22]` (naam; gram; kcal; proteïne). Kopieer het hele antwoord met de kopieerknop onder het bericht (niets selecteren; de app haalt de regels tussen [ ] er zelf uit) en ga terug naar de calorieteller: de app leest het antwoord zelf van het klembord (Chrome vraagt de eerste keer toestemming). Lukt dat niet, tik dan op *📋 Antwoord van Claude plakken* (of plak het in het zoekveld en druk op Enter). Tip: tik één keer op *⚙️ Eenmalig: Claude laten weten dat foto's over kcal gaan* en plak die tekst in de Claude-app bij je persoonlijke voorkeuren. Dan antwoordt Claude op elke foto van eten meteen in het juiste formaat. Alles staat dan klaar in de controlelijst; je past aan wat niet klopt en tikt op *Alles toevoegen*. Wat Claude zegt, blijft een schatting: vooral de hoeveelheid kan ernaast zitten.
  - Een fout product in de zoekresultaten haal je weg met **✕**. Het komt dan niet meer terug, ook niet bij automatisch invullen. Terugzetten kan via ⚙️ Instellingen → *Mijn producten*.
  - Alles wat je toevoegt, komt in *Mijn producten* en staat de volgende keer bovenaan.
- **Scherm Vandaag:** de uitleg onder de proteïnebalk en de maaltijden staan dichtgeklapt, zodat de knop om eten toe te voegen bovenaan blijft. Naast elke maaltijd staat het subtotaal; tik erop om de producten te zien.
- **Proteïne:** onder de calorieën staat een balk *Proteïne … / … g* met je streefwaarde. Die is standaard 1,2 g per kg doelgewicht (of je huidige gewicht als dat lager is); in ⚙️ Instellingen kies je 0,8, 1,2 of 1,6 g per kg, of zet je het uit. Bij elke maaltijd staat de proteïne naast de kcal. Producten zonder gekende proteïne tellen niet mee; de app zegt hoeveel dat er zijn. Koolhydraten en vet staan ter info in het uitklapvak eronder, zonder streefwaarde.
- **Alcohol** via *🍺 Bier of wijn* telt automatisch mee in wat je die dag gegeten hebt (alcohol + de koolhydraten die je van het etiket invult).
- **Polar Flow automatisch:** na het eenmalig installeren van de tussenserver (zie `server/INSTALLEREN.md`) koppel je in Instellingen met je Polar-account. Daarna haalt de app stappen, actieve kcal en trainingen vanzelf op.
- **Polar Flow met de hand:** neem 's avonds het getal uit het dagoverzicht van Polar Flow over. Vul het **totaal verbruik** in (inclusief rustverbruik) of enkel de **actieve kcal**, niet allebei. Controleer in Polar welk getal het is. Laat je het leeg, dan rekent de app met een schatting.

## Back-up

Je gegevens staan enkel op de gsm. Maak dus af en toe een back-up via ⚙️ Instellingen → *Back-up maken* en bewaar het bestand bv. in je mail of cloud. De app herinnert je daar elke 14 dagen aan. Een back-up van de oude app *Ons gewicht* kun je ook terugzetten; je kiest dan van wie de metingen zijn.

## Aanpassen

Pas je iets aan in `index.html`, verhoog dan ook het nummer in `sw.js` (`calorieteller-1` → `calorieteller-2`). Anders blijft de gsm de oude versie tonen.

## Beperkingen

- De basislijst komt uit de Amerikaanse voedingstabel USDA FoodData Central (SR Legacy, 2018, publiek domein). Amerikaanse producten kunnen wat afwijken van Belgische. Glazen en kopjes zijn vaste maten waarbij 1 ml als 1 g telt.
- Open Food Facts laat apps buiten hun eigen website niet meer op **naam** zoeken (getest op 23/11/2026). Opzoeken via **barcode** werkt wel.
- Spraak via de 🎤-knop werkt in Chrome op Android. Op een iPhone verschijnt de knop alleen als Safari spraakherkenning aanbiedt; de microfoon van het toetsenbord werkt altijd.
- De barcodescanner met camera werkt in Chrome op Android. Op een iPhone tik je de cijfers in.
- Proteïne, koolhydraten en vet komen uit dezelfde USDA-tabel (of uit Open Food Facts bij barcodes). De streefwaarde voor proteïne is een vuistregel; bij nierproblemen vraag je die best na bij je huisarts.
- Calorieën en wat je mag eten, zijn schattingen. Dit is een hulpmiddel om op te volgen, geen medisch advies.
