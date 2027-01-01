![PortalPC](https://raw.githubusercontent.com/portalpctechnieken-source/portalpctechnieken-source/main/beelden/portalpc.png)

# Mijn Huis 3D · Eigen Woning

**Bedien je woning vanaf je computer, tablet of gsm.** In de [eigen domoticaserver](#eigen-domoticaserver) maak je een scène of een weekprogramma. Vanaf een gekoppelde Android-telefoon of tablet bedien je de toestellen die je zelf deelt. Voor die functies heb je geen Home Assistant, Google-account of P1-meter nodig.

Met **[Lokale domotica](#lokale-domotica)** bedien je in versie 5.6.12 ondersteunde lampen, dimmers en schakelaars van Qbus, Niko Home Control en IPBuilding. Op Windows, Mac en Android koppel je de installatie rechtstreeks via je thuisnetwerk. Op iPhone en iPad gebruik je je eigen Home Assistant.

**Gebouwd door PortalPC** · Meer informatie via [info@portalpc.be](mailto:info@portalpc.be)

[Privacy en voorwaarden](#privacy-en-voorwaarden) · [Algemene voorwaarden](#algemene-voorwaarden) · [Zonder Google beginnen](#toestellen-toevoegen-zonder-google) · [Server toevoegen](#je-eigen-server-of-nas-toevoegen) · [Wat is nieuw?](#wat-veranderde-er) · [Bijwerken](#bijwerken-vanaf-een-eerdere-versie) · [Fout melden](#fout-melden)

## Download versie 5.6.12

**[Nieuw in 5.6.12](#nieuw-in-deze-versie)** · [Bijwerken](#bijwerken-vanaf-een-eerdere-versie) · [Eerste keer openen](#eerste-keer-openen) · [Woningeditor](#woningeditor) · [Een tool terugvinden](#je-eigen-beginscherm-in-drie-stappen) · [Radio](#radio-bij-een-onderbreking) · [P1 en verbinding](#welke-melding-zie-je)

**Domotica** · [Een eerste lamp instellen](#je-eerste-lamp) · [Dagen en uren kiezen](#een-lamp-elke-avond-aan-en-uit) · [Android koppelen](#android-koppelen) · [Thermostaat op Windows](#thermostaat-via-homekit)

**Privacy** · Open **Mijn tools → Privacy en voorwaarden**. Je bepaalt zelf of de app leert welke tools je vaak opent. Deze keuze staat op ieder toestel apart en begint uit. Lees vóór gebruik de [algemene voorwaarden](#algemene-voorwaarden) en [privacyinformatie](#privacy).

| Toestel | Download of webapp | Vereisten |
| --- | --- | --- |
| Android-telefoon of tablet | **[Download de APK](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/download/v5.6.12/MijnHuis3D-Eigen-Woning-5.6.12.apk)** | Android 8 of hoger met een actuele Android System WebView |
| **Windows 10 en 11 · installatie** | **[Download de Windows-installer](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/download/v5.6.12/MijnHuis3D-Eigen-Woning-5.6.12-Setup-x64.exe)** | Windows x64 · installatiewizard per gebruiker |
| Windows-pc · draagbare versie | **[Download de Windows-zip](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/download/v5.6.12/MijnHuis3D-Eigen-Woning-5.6.12-Windows-x64.zip)** | Windows x64 met een moderne browser |
| Mac · testversie | **[Download de Mac-zip](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/download/v5.6.12/MijnHuis3D-Eigen-Woning-5.6.12-macOS-universal.zip)** | macOS 14 of hoger · Apple Silicon en Intel |
| iPhone en iPad · webapp | **[Open in Safari](https://portalpctechnieken-source.github.io/mijn-huis-3d/)** | Recente Safari · [Zet op beginscherm](#iphone-en-ipad) |

Bij een eerste installatie zijn er nog geen toestellen gekoppeld. De Woningeditor opent met een voorbeeld dat je kunt aanpassen. Kies je eigen apparaten via **Mijn tools**. Voor gedeelde lampen en stekkers kun je de eigen domoticaserver gebruiken. Home Assistant blijft beschikbaar voor aanvullende koppelingen.

Bij [Releases](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v5.6.12) vind je dezelfde downloads. Kies het installatiebestand voor jouw toestel. De automatisch gemaakte bestanden **Source code** van GitHub bevatten geen installeerbare app.

## Nieuw in deze versie

| Mogelijkheid | Zo begin je |
| --- | --- |
| **Je eigen kamers in 3D** | Open [Woningeditor](#woningeditor). Pas het voorbeeld aan of teken een nieuwe verdieping. Plaats lichtpunten en stopcontacten per kamer. |
| **Foto’s en plattegronden** | Kies [Foto’s](#een-plattegrond-of-foto-gebruiken) om een wand of gevel te tonen. Van een duidelijke plattegrond kan de editor een voorstel maken. Je controleert het vóór je het toevoegt. |
| **Lampen en stekkers bedienen** | [Koppel een punt](#een-lamp-of-stekker-koppelen) aan een geschikt toestel en vraag de stand op. Je bevestigt elke aan- of uitopdracht. |
| **Hetzelfde voorbeeldhuis op elk platform** | Sleep om het huis op het startscherm te draaien. Op Windows, Mac en Android wissel je met **Dagweergave** en **Avondweergave** van licht. Bij een actuele stroommeting zie je afname in blauw en teruglevering in groen. |
| **Zoomen op een aanraakscherm** | Knijp met twee vingers om in en uit te zoomen. Het dashboard en de editor beperken de grootte van het 3D-beeld om het grafische geheugen te ontzien. |
| **Herstel van het beeld** | [Open 3D opnieuw](#als-het-beeld-wegvalt) vanuit de huisfoto of de plattegrond. Op Android kan de app het dashboard ook een keer zelf herstellen. |

![Woningeditor met de living, keuken, hal en het bureau op het gelijkvloers. In de living staan vijf stopcontacten en een lichtpunt.](handleiding/woningeditor-5612.png)

*Voorbeeld van het gelijkvloers. Kies een symbool in de kamer of selecteer een punt in de lijst **Aansluitingen**.*

[Werk je bestaande installatie bij](#bijwerken-vanaf-een-eerdere-versie) of ga naar [Eerste keer openen](#eerste-keer-openen).

## Snel aan de slag

| Ik wil… | Waar begin ik? | Wat heb ik nodig? |
| --- | --- | --- |
| [Mijn woning tekenen](#woningeditor) | Mijn tools → Woningeditor | Je kunt meteen met het voorbeeld beginnen |
| [Een foto van mijn plan gebruiken](#een-plattegrond-of-foto-gebruiken) | Woningeditor → Foto’s | Een afbeelding in JPG, PNG of WebP |
| [Een lamp in mijn ontwerp bedienen](#een-lamp-of-stekker-koppelen) | Woningeditor → Kamer → Lichtpunt | Een ondersteunde lamp die je in de app hebt toegevoegd |
| [Een lamp elke avond uitschakelen](#een-lamp-elke-avond-aan-en-uit) | Domoticaserver → Regels | Windows-pc of Mac die thuis aanblijft |
| [Een stekker bedienen met Android](#android-koppelen) | Domoticaserver → Android | De nieuwe app op computer en Android, op hetzelfde thuisnetwerk |
| [Een installatie lokaal bedienen](#lokale-domotica) | Mijn tools → Lokale domotica | Het lokale adres en de juiste gegevens voor je merk |
| [Het radiovolume regelen](#radiovolume) | Mijn tools → Radio | Internetverbinding |
| [Radio bedienen vanaf mijn gsm](#radio-op-de-tablet-bedienen) | Radio → Tablet bedienen | Twee Android-toestellen met 5.6.12 en dezelfde Home Assistant |
| [Buitenshuis mijn huis bedienen](#buitenshuis-verbinden) | Koppelingen → Verbinding | Een eigen, bereikbaar Home Assistant-adres met HTTPS |
| [Een nachtschema maken](#cameraschemas-instellen) | Mijn tools → Cameraschema’s | Een camera en geschikte sensoren in Home Assistant |

Je kiest op elk toestel je eigen woning. De indeling en opgeslagen voorstellen blijven op dat toestel. Wil je dezelfde apparaten zien op je gsm en tablet? Koppel je Android-toestellen aan de computer voor gedeelde lampen en stekkers. Voor Home Assistant-apparaten koppel je elk toestel aan dezelfde Home Assistant. Gebruik een eigen account per gebruiker. De app bevat geen vooraf gekoppelde apparaten of inloggegevens.

## Woningeditor

Open **Mijn tools → Woningeditor**. Vind je de knop niet? Kies **Alle tools → Alles tonen** en zoek op **Woningeditor**. Tik op **+** naast de naam om de editor onder **Mijn keuze** te zetten.

Het eerste ontwerp bevat een gelijkvloers en een bovenverdieping. Je kunt zonder koppeling oefenen. Kies **Living**, tik op **Lichtpunt 1** en kies **Voorbeeldlicht aan**. Alleen het licht in de 3D-weergave verandert. De optie voor voorbeeldlicht verschijnt bij een lichtpunt zonder gekoppeld toestel.

### Een verdieping en kamers tekenen

1. Kies bovenaan **+ Verdieping** voor een leeg werkvlak. Geef de verdieping een naam. Met **Lager** en **Hoger** bepaal je de volgorde. De eerste verdieping ligt het laagst.
2. Kies **Kamer → Kamer toevoegen**. Vul een kamernaam, breedte en diepte in meters in. Versleep de kamer op het plan of trek aan de hoek rechtsonder. Tik op **Klaar**. Kamers mogen elkaar raken en moeten vrij blijven van overlap.
3. Voeg met **+ Kamer** een volgende kamer toe. Wil je iets aanpassen? Kies de ruimte op het plan of in de lijst **Ruimte** en tik op **Kamer wijzigen**.
4. Kies in een kamer zonder aansluitingen **5 stopcontacten + 1 lichtpunt** om met een standaardindeling te beginnen. Met **Lichtpunt** of **Stopcontact** voeg je één punt toe. Tik daarna op de gewenste plek in de kamer of kies **Vrije plaats**.
5. Kies een punt, geef het een naam en kies het type, bijvoorbeeld **Inbouwspot**, **Ledstrip**, **Dubbel** of **Slimme stekker**. Versleep het symbool of vul **Vanaf links (%)** en **Vanaf boven (%)** in. Met twee keer 50% zet je het punt in het midden. Het blijft in het midden wanneer je de kamer groter maakt.
6. Kies **Deze kamer in 3D** voor een detail, **3D** voor de verdieping of **Hele huis** voor alle niveaus. Draai met één vinger of de muis en zoom met twee vingers of het muiswiel. Kies **Plan** om verder te tekenen.

Met de gebogen pijl **Ongedaan maken** herstel je een eerdere bewerking uit deze sessie. De editor gebruikt een werkvlak van 12 bij 9 meter per niveau. Een ontwerp kan maximaal 10 verdiepingen bevatten, met 32 kamers per verdieping en 32 punten per kamer. De meubels zijn voorbeelden. Gebruik de schets alleen als hulpmiddel bij het indelen van je woning.

### Een plattegrond of foto gebruiken

Open **Foto’s** in de editor. Kies een JPG, PNG of WebP van maximaal 12 MB per afbeelding.

| Knop | Resultaat |
| --- | --- |
| **Plattegrond kiezen** | De editor zoekt maximaal 16 rechthoekige kamers op een tekening. Bekijk het voorstel en kies **Als verdieping toevoegen** of **Annuleren**. Bestaande verdiepingen blijven staan. |
| **Onderlegger** | Je tekening verschijnt onder het plan van deze verdieping. Teken de kamers zelf over. |
| **Gevel toevoegen** | De editor toont je gevelfoto in het aanzicht van het hele huis. Neem de foto recht van voren. |
| **Wand van …** | Een foto verschijnt op de wand van de geselecteerde kamer in 3D. Selecteer eerst de juiste kamer. |

Voor herkenning werkt een recht van boven gefotografeerde plattegrond met donkere muren op een lichte achtergrond het best. Controleer de maten, muren en openingen zelf. Bij gewone interieur- of gevelfoto’s teken je de kamers en aansluitingen zelf. De huisfoto van het startscherm en de foto’s van je ontwerp stel je apart in.

### Een lamp of stekker koppelen

1. Voeg de lamp of slimme stekker eerst toe in de app of via een ondersteunde koppeling. Controleer of je het juiste toestel herkent aan de naam.
2. Kies in de editor een lichtpunt of stopcontact. Tik onder **Slim bedienen** op **Toestellen ophalen** of **Lijst vernieuwen**. Voor een lichtpunt zie je de beschikbare lampen en voor een stopcontact de beschikbare schakelaars.
3. Kies **Gekoppeld toestel** en selecteer de juiste naam. Hiermee bewaar je de koppeling. De schakelstand blijft gelijk.
4. Kies **Stand opvragen**. Controleer de naam en de gemelde stand. Als schakelen beschikbaar is, kies je **Aan** of **Uit** en bevestig je de opdracht. Bij een onbekende stand controleer je eerst het apparaat. De gemelde stand is een momentopname.
5. Kies **Alleen in ontwerp** als je de koppeling wilt verwijderen. Het toestel blijft beschikbaar in de app.

| Toestel waarop je de editor opent | Beschikbare koppelingen |
| --- | --- |
| Windows en Mac | Ingestelde lampen en schakelaars van de eigen domoticaserver en geselecteerde Home Assistant-apparaten |
| Android | Rechtstreekse Hue- en Shelly-koppelingen, apparaten gedeeld via de eigen domoticaserver en geselecteerde Home Assistant-apparaten |
| iPhone en iPad | Geselecteerde lampen en schakelaars via Home Assistant in de webapp |

Een gewoon stopcontact heeft een geschikte slimme stekker of schakelaar nodig. Voor dimmen en kleuren gebruik je de bestaande apparaatbediening als het toestel dat ondersteunt.

### Waar staat mijn ontwerp?

Controleer voor je sluit of **Lokaal bewaard** verschijnt. Zie je **Niet bewaard**? Laat het venster open en controleer de vrije ruimte op je toestel. De editor bewaart het plan, de foto’s en de toewijzingen in het app- of browserprofiel van dit toestel. Deel je lampen via een server, dan blijft je ontwerp op het toestel waarop je het maakte. Het verhuist niet automatisch mee naar een andere gsm of tablet. Bewaar je originele tekeningen en foto’s apart en wis de lokale appgegevens of browseropslag niet.

### Als het beeld wegvalt

- **3D-weergave** · Op het startscherm verschijnt een huisfoto. In de editor kun je op de plattegrond verder werken. Tik op **3D opnieuw openen** om nog eens te proberen. Blijft 3D onbeschikbaar, dan kun je de foto of het plan blijven gebruiken.
- **Android-dashboard** · Als Android het weergaveproces stopt bij een zichtbaar en ontgrendeld dashboard, probeert de app het scherm één keer opnieuw te openen. Na twee minuten met een werkend dashboard is opnieuw automatisch herstel mogelijk. Verschijnt **Het huisscherm is gestopt**, tik dan op de melding om je woning te heropenen. Een onderbroken deurbelbeeld moet je zelf opnieuw openen.

## Eigen domoticaserver

Met een Windows-pc of Mac die thuis aanblijft, kun je lampen en stekkers op vaste uren schakelen. De computer bewaart je regels en voert ze lokaal uit. Je kunt het tabblad van je browser sluiten. Houd het programma Mijn Huis 3D open en laat de computer wakker.

| Wat wil je doen? | Zonder Home Assistant in 5.6.12 |
| --- | --- |
| Lamp of stekker schakelen en stand opvragen | Op Windows en Mac via een ondersteunde directe koppeling. Op Android ook via de gekoppelde computer. |
| Meerdere toestellen met één knop bedienen | Maak op de computer een handmatige scène voor maximaal 12 toestellen. |
| Een weekprogramma uitvoeren | Maak op de computer aparte schakelmomenten voor aan en uit. De telefoon mag uit staan. |
| Verbruik bekijken | Gebruik de bestaande rechtstreekse [HomeWizard P1-koppeling](#je-homewizard-p1-meter-koppelen). |
| Een thermostaat bedienen | Windows heeft een [proefkoppeling voor één vrije HomeKit-thermostaat](#thermostaat-via-homekit). |
| De volledige woning uit Home Assistant overnemen | Koppelingen, schema’s en toegangsrechten worden niet automatisch overgezet. Behoud Home Assistant voor de functies die je daar gebruikt. |

### Je eerste lamp

1. Installeer **Eigen Woning 5.6.12** op Windows of Mac en open het dashboard. Gebruik bij een update hetzelfde gebruikersprofiel.
2. Kies **Mijn tools → Toestel toevoegen** voor [Hue, Shelly Gen2+ of een geschikte Tuya-stekker](#lampen-en-stopcontacten-toevoegen). Voor **Qbus, Niko Home Control I of II en IPBuilding** open je [Lokale domotica](#lokale-domotica) en lees je de uitgangen van je installatie in. Bij een oudere koppeling open je die installatie één keer opnieuw.
3. Open **Domoticaserver → Apparaten**. Controleer eerst de stand van een lamp die je kunt zien. Schakel die één keer en vergelijk de bevestiging met de echte lamp.
4. Ontbreekt een lamp? Controleer of ze via de computer zelf te bedienen is. Alleen lokaal gekoppelde schakelbare uitgangen komen in de lijst. Een toestel dat alleen in Google Home of Home Assistant staat, verschijnt hier niet vanzelf.

### Een lamp elke avond aan en uit

1. Ga naar **Domoticaserver → Regels → + Nieuwe regel**. Geef de regel de naam *Leeslamp aan*.
2. Kies **Vaste dagen en tijd**, selecteer alle gewenste dagen en vul bijvoorbeeld **18.00 uur** in. Kies **Aan** bij de leeslamp. Laat alle andere toestellen ongemoeid.
3. Kies **Regel bewaren** en controleer je keuzes. Pas na **Activeren** schakelt de klok. Na elke wijziging activeer je de regel opnieuw.
4. Maak een tweede regel *Leeslamp uit* voor **23.00 uur** op dezelfde dagen en kies **Uit**. Activeer ook die regel. Valt het einde na middernacht, kies dan de volgende dag voor het uitschakelen.
5. Kijk onder **Logboek** hoeveel toestellen de gewenste stand bevestigden. Als één toestel geen antwoord geeft, kunnen de andere toestellen al geschakeld zijn. Controleer het toestel voordat je een opdracht herhaalt.

Voor een scène zoals *Filmavond* kies je **Alleen handmatig starten**. Selecteer de toestellen en de gewenste standen. Met **Nu uitvoeren** bedien je de echte toestellen meteen, ook als het tijdschema uit staat.

De server volgt de klok en tijdzone van de computer. Een schakelmoment kan binnen de ingestelde minuut plaatsvinden. Gemiste minuten worden na een onderbreking overgeslagen. Twee actieve regels voor hetzelfde toestel op hetzelfde tijdstip zijn geblokkeerd. Geef trage controllers voldoende tijd tussen opdrachten. Gebruik de klok uitsluitend voor toepassingen die veilig blijven bij een gemiste opdracht. Laat de beveiliging van verwarming, laadapparaten en andere kritieke installaties bij de apparatuur zelf.

### Android koppelen

1. Kies op de computer **Domoticaserver → Apparaten → Delen** bij elke lamp of stekker die je vanaf je Android-toestellen wilt bedienen. Alle gekoppelde Android-toestellen krijgen toegang tot dezelfde selectie.
2. Ga op de computer naar **Domoticaserver → Android**. Kies het adres van je computer op je vertrouwde thuisnetwerk. Tik op **Koppeling inschakelen** en **Koppelcode maken**.
3. Verbind je Android-telefoon of tablet met hetzelfde thuisnetwerk. Kies in de APK van 5.6.12 **Domoticaserver → Koppeling → Computer koppelen**. Vul de volledige koppeltekst binnen vijf minuten in. Gebruik voor elk volgend toestel een nieuwe code. Deel de code nooit via een openbaar bericht of een schermafbeelding.
4. Ga naar **Apparaten** op Android. Vraag de stand op en probeer je testlamp. De computer moet bereikbaar blijven. Regels maken, logboek bekijken, thermostaat bedienen en toestellen delen doe je op de computer.
5. Kies op de computer **Delen stoppen** bij een toestel om het voor alle gekoppelde Android-toestellen te verbergen en bediening te blokkeren. Bij een verloren gsm kies je **Alle koppelingen intrekken** en koppel je de overige toestellen opnieuw. **Koppeling uitschakelen** stopt ook de lokale netwerkdienst.

**Geen verbinding?** Controleer of je op hetzelfde netwerk zit, of de computer wakker is en of het gekozen adres nog klopt. De optionele verbinding gebruikt versleuteld verkeer op TCP-poort 8947 op het gekozen adres. Houd de firewall actief. Stel geen poort op je router open. Bij een gewijzigd computeradres schakel je de koppeling uit en koppel je opnieuw op het nieuwe adres. De webapp op iPhone en iPad toont de stappen voor de computer. De rechtstreekse afstandsbediening werkt in deze versie op Android.

### Thermostaat via HomeKit

**Windows · proefversie** voor één wifi-thermostaat met één verwarmingszone. De koppeling gebruikt [aiohomekit](https://github.com/Jc2k/aiohomekit). Getest met een gesimuleerde thermostaat. Ondersteuning van jouw model hangt af van de firmware en beschikbare functies. Bluetooth, Thread, HomeKit-bruggen en meerdere zones vallen buiten deze proef.

- Is je thermostaat al gekoppeld aan Home Assistant of Apple Woning? Laat die koppeling staan. Een [bestaande HomeKit-koppeling](https://www.home-assistant.io/integrations/homekit_controller/) kan voorkomen dat het toestel opnieuw zichtbaar wordt. Een reset kan bestaande bediening en automatiseringen onderbreken.
- Gebruik voor een vrij toestel een vast lokaal adres via een adresreservering in je router. Open **Domoticaserver → Thermostaat via HomeKit → Thermostaat zoeken**. Kies je eigen thermostaat en **Code opvragen**. Vul de acht cijfers binnen twee minuten in op dezelfde computer. Deel de code met niemand.
- Kies **Stand uitlezen**. Controleer de meting en de doeltemperatuur. Bij verwarmen kies je 10 tot 25 °C in stappen van 0,5 °C binnen het bereik van je toestel. De app leest de doeltemperatuur terug voordat ze de verwarmingsstand inschakelt. Controleer na een fout de werkelijke stand op de thermostaat.
- Dit is **handmatige bediening**. De weekklok voor lampen en de automatische stop na een [extra uur verwarmen via Home Assistant](#een-extra-uur-verwarmen) gelden hier niet. Het eigen programma van je thermostaat kan actief blijven. De gemelde stand is geen meting van het gasverbruik.
- Verandert het adres van de thermostaat, herstel dan het vorige adres om hem weer te bereiken. **Thermostaat ontkoppelen** verwijdert de koppeling op het toestel. Andere HomeKit-gebruikers kunnen daardoor hun toegang verliezen.

### Starten zonder venster

Voor dagelijks gebruik volstaat de gewone app. Wie zelf een permanente taak wil instellen, start de server onder dezelfde gebruiker. Sluit vooraf het gewone startvenster. Start één exemplaar per computer.

- Op Windows start je `MijnHuis.exe --server` vanuit de programmamap.
- Op macOS start je `"/Applications/Mijn Huis 3D.app/Contents/MacOS/MijnHuis3D" --server`.
- Open daarna op **dezelfde computer** [het lokale dashboard](http://127.0.0.1:8784/). Deze update maakt zelf geen opstarttaak aan.

**Overstappen in stappen** · Test eerst één lamp. Vergelijk het logboek met het werkelijke resultaat. Zorg dat voor hetzelfde toestel maar één klok actief is. Behoud Home Assistant voor bestaande camera- en deurbelkoppelingen, cameraschema’s, Google Home-opdrachten, de radio-afstandsbediening en verwarmingsregels die daarvan afhangen. De nieuwe server bestuurt deze functies nog niet zelfstandig.

## Lokale domotica

Op **Windows, Mac en Android** kun je in versie 5.6.12 rechtstreeks lampen, dimmers en schakelaars bedienen. De bestaande controller en zijn programmering blijven in gebruik. Voor deze route heb je geen Google-account of Home Assistant nodig. Op **iPhone en iPad** gebruik je [je eigen Home Assistant](#domotica-via-home-assistant).

### Welk adres vul ik in?

Gebruik het lokale IPv4-adres uit de configuratie van je installatie of uit de apparatenlijst van je router. De adressen hieronder zijn fictieve voorbeelden. Vul het adres zonder `http://` of poortnummer in. Bij Qbus kies je de poort apart. De andere merken gebruiken de vaste poort in de tabel.

| Merk | Lokaal IP-adres van | Voorbeeld | Standaardpoort |
| --- | --- | --- | --- |
| Qbus | De MQTT-server waarmee de Qbus MQTT Gateway verbonden is | `192.168.10.20` | `1883` of met TLS meestal `8883` |
| Niko Home Control I | De controller of IP-interface van generatie I | `192.168.10.21` | `8000` |
| Niko Home Control II | De connected controller II of draadloze slimme hub met Hobby API | `192.168.10.22` | `8884` met TLS |
| IPBuilding | De IPBox met actieve lokale REST-interface | `192.168.10.23` | `30200` |

### Installatie toevoegen

1. Verbind je telefoon, tablet of computer met het vertrouwde thuisnetwerk van de installatie. Controleer het merk en de generatie op de controller.
2. Open **Mijn tools → Lokale domotica → Installatie toevoegen** en kies het merk. Vul bij **Naam** bijvoorbeeld *Beneden* in en bij **Lokaal IP-adres** het adres uit je eigen installatie.
3. Volg de aanwijzingen voor je merk hieronder. Gebruik bij TLS eerst **Certificaat ophalen** en [controleer de vingerafdruk](#certificaat-controleren).
4. Kies **Verbinden en opslaan**. Open de installatie in **Lokale domotica** en kies **Vernieuwen** om de standen op te vragen.
5. Kies één herkenbare lamp. Controleer welk toestel de uitgang werkelijk bedient, zeker bij programmeerbare schakelacties. Kies **Aan**, controleer de lamp en de teruggelezen stand, en zet ze daarna weer in de oorspronkelijke stand. Bij geschikte dimmers versleep je de schuifregelaar en kies je **Dimmen**.

**Een voorbeeld met IPBuilding** · Stel dat je IPBox op `192.168.10.23` staat. Kies **IPBuilding**, vul *Gelijkvloers* en `192.168.10.23` in, controleer poort `30200` en kies **Verbinden en opslaan**. Controleer met **Vernieuwen** of de stand van een lamp verandert als je de wandschakelaar gebruikt. Test pas daarna **Aan** en **Uit** in de app.

### Wat heb je per merk nodig?

**Qbus** · De CTD-controller spreekt zelf geen MQTT. Laat de [Qbus MQTT Gateway](https://github.com/Qbus-iot/qbus-mqttgw) op Linux of in Docker draaien, op hetzelfde subnet als de CTD. Verbind de gateway met je eigen MQTT-server, ook wel broker genoemd. Beide moeten blijven draaien. Gebruik de standaard MQTT-onderwerpen onder `cloudapp/QBUSMQTTGW/`. De [Qbus-documentatie bij Home Assistant](https://www.home-assistant.io/integrations/qbus/) noemt de reeksen CTD01E tot CTD03E en CTD10 tot CTDMax.

- Vul bij **Lokaal IP-adres van de MQTT-server** het adres van je broker in. Als de gateway meerdere controllers doorgeeft, kun je bij **CTD-filter** het IP-adres, de ID of het serienummer van één CTD invullen.
- Vul de MQTT-gebruikersnaam en het wachtwoord in als je server daarom vraagt. Gebruik een account met alleen de nodige rechten. Gebruik bij voorkeur TLS, zeker als je aanmeldgegevens invult. De standaardpoort `1883` is onversleuteld. Gebruik die alleen op een afgeschermd, vertrouwd netwerk. Voor TLS moet je server zelf een beveiligde verbinding aanbieden, meestal op `8883`.

**Niko Home Control I** · Zorg dat de gewenste aan/uit-acties en dimmers in de controller voor bediening via de smartphone zijn ingesteld. Controleer wat elke actie doet. Dezelfde soort actie kan in verschillende woningen iets anders aansturen. Gebruik de [uitleg voor generatie I](https://www.openhab.org/addons/bindings/nikohomecontrol/) om de juiste interface te herkennen.

**Niko Home Control II** · Activeer voor je eigen woning de [Hobby API](https://guide.niko.eu/nl/connhc2/lv/hobby-api). Vraag via de programmeersoftware bij **Dashboard → Geconnecteerde services beheren** een persoonlijk toegangstoken aan. Vul het in op je eigen toestel en vernieuw het jaarlijks volgens de [instructies van Niko](https://guide.niko.eu/nl/smnhc2/lv/hobby-api). De bediening verloopt lokaal via MQTT met TLS. Niko vermeldt een actieve internetverbinding als vereiste. Volledige werking zonder internet is dus niet gegarandeerd. Deze koppeling geeft geen professionele licentie. Voor beroepsmatig gebruik heeft Niko een afzonderlijke [systeemintegrator-API](https://guide.niko.eu/nl/connhc2/lv/systeemintegrator-api).

**IPBuilding** · Controleer eerst of je installatie een [IPBox met de lokale REST-interface](https://github.com/markminnoye/HA-IPBuilding) heeft. Versie 4.0 ondersteunt herkenbare lampen, stopcontacten en dimmers. De aparte [IPBuilding Gateway](https://github.com/markminnoye/IPBuilding-Gateway) op poort `8080` gebruikt een andere interface. Laat bij een nieuw model de compatibiliteit met de IPBox-interface bevestigen.

### Certificaat controleren

TLS versleutelt de verbinding. Bij Niko II en bij Qbus met TLS controleer je ook aan welk toestel je je gegevens geeft.

1. Kies **Certificaat ophalen**.
2. Vraag je installateur via een onafhankelijk kanaal om de SHA-256-vingerafdruk van het certificaat op de controller of MQTT-server. Je kunt deze ook via de vertrouwde beheeromgeving van je eigen server opzoeken.
3. Vergelijk de **volledige** vingerafdruk. Bevestig het vinkje alleen bij een exacte overeenkomst. Kun je de waarde niet controleren of wijkt ze af? Stop en laat eerst adres, poort en certificaat nakijken.
4. Ook na een certificaatwissel moet je de nieuwe vingerafdruk apart controleren.

### Wat als iets ontbreekt?

| Wat zie je? | Wat kun je doen? |
| --- | --- |
| Geen verbinding | Controleer wifi, adres, poort en gekozen generatie. Een gastnetwerk kan verbindingen tussen apparaten blokkeren. |
| Qbus geeft geen apparaten door | Controleer of de gateway de CTD ziet en met dezelfde MQTT-server is verbonden. Probeer zonder controllerfilter en controleer de leesrechten. |
| Niko II weigert de aanmelding | Controleer of de Hobby API actief is en of je token nog geldig is. |
| Alleen een naam of geen bedieningsknop | Gebruik **Lokale domotica** voor directe bediening. Bij een onbekende stand, beperkte rechten of een niet-ondersteund type kan bediening ontbreken. |
| Een opdracht is niet bevestigd | Controleer de fysieke lamp en kies **Vernieuwen** voordat je opnieuw schakelt. Controleer of de app **Stand bevestigd door de installatie** meldt. Een verzonden opdracht bewijst nog niet dat het toestel reageerde. |

**Je gegevens en je netwerk** · Stel de rechtstreekse koppeling op elk toestel afzonderlijk in. **Verwijderen** haalt de koppeling van dat toestel. De programmering van de controller blijft behouden. De app bewaart de aanmeldgegevens lokaal met Windows-gegevensbeveiliging, de macOS-sleutelhanger of Android Keystore. Bescherm de toegang tot je telefoon of computer. Niko I en de IPBox werken via onversleuteld lokaal verkeer. Houd de installatie op een afgeschermd netwerk en zet geen poorten naar internet open. Deel geen wachtwoorden, tokens, serienummers of schermafbeeldingen met aanmeldgegevens.

**Getest met simulaties** · We hebben de koppelingen met gesimuleerde controllers gecontroleerd. De werking op jouw hardware hangt af van firmware en configuratie. De Mac-download is een testversie die nog niet op een echte Mac is uitgevoerd.

### Domotica via Home Assistant

Gebruik deze route op iPhone en iPad of als je de installatie al via Home Assistant bedient. Voeg je merk eerst toe in je eigen Home Assistant. Controleer daar of je de lamp kunt bedienen en de stand kunt teruglezen.

| Merk | Koppeling in Home Assistant |
| --- | --- |
| Qbus | Verbind [MQTT](https://www.home-assistant.io/integrations/mqtt/) met dezelfde server als de gateway en voeg [Qbus](https://www.home-assistant.io/integrations/qbus/) toe. |
| Niko Home Control I | Gebruik de [integratie voor generatie I](https://www.home-assistant.io/integrations/niko_home_control/). |
| Niko Home Control II | Gebruik een passende koppeling met de Hobby API, bijvoorbeeld de [community-integratie voor generatie II](https://github.com/joleys/niko-home-control-II). |
| IPBuilding | Voor een IPBox bestaat de [community-integratie HA-IPBuilding](https://github.com/markminnoye/HA-IPBuilding). |

Open op [iPhone of iPad](#iphone-en-ipad) de webapp en kies **Mijn tools → Lokale domotica → Koppelingen openen**. Meld je via HTTPS aan bij je eigen Home Assistant. Met **IP-adres bewaren** maak je alleen een lokale vermelding. Gebruik **Apparaten** voor de beschikbare lampen en schakelaars. Op Android, Windows en Mac vind je de selectie via **Koppelingen → Apparaten kiezen**. Deze route vereist een bereikbare Home Assistant.

## Radiovolume

Open **Mijn tools → Radio** en kies een zender. Je luistert via internet. Om op dit toestel te luisteren heb je geen Home Assistant nodig. De app bevat geen DAB+-tuner.

Ondersteunt je browser volumeregeling? Dan staat de schuifregelaar **Radiovolume** bij het eerste gebruik op **45%**. Anders gebruik je de volumeknoppen van je toestel. De app verandert het systeemvolume niet.

| Situatie | Wat kun je doen? |
| --- | --- |
| De radio speelt op 0% | Kies **Geluid aan · 25%** in de speler of de minispeler. |
| De radio staat op pauze en op 0% | Kies **Volume op 25%**. De radio blijft op pauze tot je **Hervat** kiest. |
| Je wilt even stilte bij een volume boven 0% | Kies **Dempen**. Met **Geluid aan** keer je terug naar hetzelfde volume. |

Kies **Verkleinen** om de minispeler te gebruiken. Het volume en de demping blijven behouden als je van zender wisselt, ook als je de zender op je Android-tablet [vanaf je gsm kiest](#radio-op-de-tablet-bedienen). Met lokale opslag onthoudt de app beide instellingen ook na het sluiten en opnieuw openen op hetzelfde toestel en in hetzelfde browserprofiel.

**Nog altijd stil?** Controleer het mediavolume van je toestel en kijk of je de juiste luidspreker of hoofdtelefoon gebruikt. De bediening is getest met gesimuleerde radioweergave. Daarmee is het geluid uit de luidsprekers van echte toestellen niet gecontroleerd.

### Radio bij een onderbreking

1. Open **Mijn tools → Radio**, kies een zender en laat de app zichtbaar. Met **Verkleinen** kun je het dashboard blijven gebruiken.
2. Valt de verbinding kort weg, dan probeert de speler dezelfde zender maximaal twee keer opnieuw. De eerste wachttijd is één seconde, de tweede drie seconden. Als de stream blijft laden, krijgt die eerst twintig seconden om te herstellen.
3. Bij **Opnieuw verbinden…** blijven volume en demping behouden. Met **Pauze**, **Stop** of een andere zender annuleer je de geplande poging.
4. Zie je **Onderbroken**? Controleer je internetverbinding en tik op **Opnieuw**. Probeer een andere zender als alleen deze stream uitvalt.

Bij een verborgen app, een geblokkeerde afspeelactie of een ongeschikt audioformaat kunnen de automatische pogingen uitblijven. Open de speler opnieuw en tik zelf op **Opnieuw**. Voor een stille speler die wel verder speelt, zie [Radiovolume](#radiovolume).

## Radio op de tablet bedienen

Je gsm kiest de zender. De tablet speelt de radiostream zelf af. De app stuurt hiervoor de zenderkeuze of pauze en een tijdstip naar je eigen Home Assistant. Die kan de geschiedenis van de helper bewaren. Geluid van andere apps op je gsm valt hierbuiten.

1. Installeer op je **Android-tablet én Android-gsm** versie 5.6.12. Verbind elk toestel via **Koppelingen** met dezelfde Home Assistant. Geef elk toestel een eigen toegangstoken. Gebruik automatische tijd op beide apparaten.
2. Open in Home Assistant **Instellingen → Apparaten en diensten → Helpers → Helper aanmaken → Tekst**. Geef de helper de naam **Mijn Huis 3D Radio**, kies minstens **64** als maximumlengte en controleer de entiteits-ID `input_text.mijn_huis_3d_radio`. De app gebruikt precies deze naam. [Uitleg van Home Assistant](https://www.home-assistant.io/integrations/input_text/).
3. Open op de tablet **Radio → Tablet bedienen → Op dit toestel ontvangen**. Wacht op **Ontvangst aan**. Zet het mediavolume zacht voor de eerste test. Je kunt terug naar het huis zolang de app zichtbaar blijft.
4. Open op de gsm **Radio → Tablet bedienen**, kies bijvoorbeeld **MNM** in de keuzelijst en tik op **Speel op tablet**. Kies een andere zender om te wisselen. Tik op **Pauze** om te stoppen. De gewone zenderknoppen spelen op de gsm zelf.
5. Richt de eerste test op één tablet. Alle toestellen met ontvangst aan in dezelfde woning volgen deze helper. Met **Ontvangst uitzetten** stop je de bediening op afstand. Na het herstarten van de app zet je de ontvangst opnieuw aan.

**Geen geluid?** Bekijk het [radiovolume](#radiovolume) en de demping op de tablet. Probeer daar rechtstreeks een zender en controleer de helper, verbinding en klok op beide toestellen. De gsm bevestigt het versturen, de tablet toont of de stream speelt. Opdrachten van voor het inschakelen worden overgeslagen. Voor gewoon lokaal luisteren heb je geen Home Assistant nodig.

## Buitenshuis verbinden

De eenvoudigste optie is één eigen HTTPS-adres van Home Assistant dat zowel op wifi als op mobiele data werkt. Je kunt daarvoor bijvoorbeeld [externe toegang van Home Assistant](https://www.home-assistant.io/docs/configuration/remote/) gebruiken. Een clouddienst kan geld kosten. Controleer eerst of je dat adres zelf in de browser kunt openen.

1. Ga in Home Assistant naar je **profiel → Beveiliging → Langdurige toegangstokens**. Maak voor dit toestel een eigen token met de nodige rechten. Deel het nooit in een screenshot of een melding.
2. Open **Koppelingen** in Eigen Woning. Vul bij de eerste koppeling je eigen HTTPS-adres en het token in. Kies **Verbinden → Apparaten kiezen**. Eén overal bereikbaar adres volstaat.
3. **Optioneel op Android met twee adressen**. Koppel eerst thuis via HTTPS. Stop zo nodig even de deurbelbewaking. Ga naar **Koppelingen → Verbinding → Buitenshuis**. Geef het tweede HTTPS-adres van dezelfde Home Assistant en een tweede, nieuw token van dezelfde gebruiker op. Kies **Buitenshuis verbinden**. Beide adressen moeten bij het instellen bereikbaar zijn met geldige certificaten. Zet de deurbelbewaking daarna weer aan als je die gebruikte.
4. Controleer eerst op wifi of je huis klopt. Zet op je gsm wifi uit en open de app op mobiele data. Controleer een bekende meting. Zet wifi weer aan en herhaal. Bij het wisselen van netwerk kan het nodig zijn een geopend camerabeeld te heropenen.

De Android-app met twee adressen probeert de tweede route bij een onbereikbare thuisverbinding. Bij een geweigerde aanmelding of ongeldig certificaat stopt de opdracht. Controleer de stand van een apparaat voordat je een mislukte opdracht herhaalt. Alleen lokaal HTTP geeft geen automatische omschakeling. Rechtstreeks via IP gekoppelde apparaten blijven afhankelijk van het lokale netwerk. Voeg ze via Home Assistant toe als je ze via die verbinding wilt bereiken. Je eigen Home Assistant moet aanstaan en bereikbaar zijn. Een Google-account bij de maker is niet nodig.

## Cameraschema’s instellen

Voorbeeld voor een tuincamera, elke nacht van **23.00 tot 06.00 uur**. Vervang de voorbeeldnamen door de ID’s uit je eigen Home Assistant. Daar moeten de camera, de sensoren en voor meldingen ook de mobiele meldactie al functioneren.

| Functie | Voorbeeldsensor | Actie |
| --- | --- | --- |
| Beweging | `binary_sensor.tuin_beweging` | Melding naar `notify.mobile_app_telefoon` |
| Persoonsalarm | `binary_sensor.tuin_persoon` | Melding naar je telefoon bij persoonsdetectie |
| Opnames | `binary_sensor.tuin_beweging` | Clip via `camera.record` voor `camera.tuin` |

1. Open **Mijn tools → Cameraschema’s** of ga via **IP & domotica**. Selecteer de camera of vul bijvoorbeeld `camera.tuin` in.
2. Kies één functie. Vul de sensor in en voor meldingen ook de [meldactie van je mobiele app](https://companion.home-assistant.io/docs/notifications/notifications-basic/). Persoonsalarm vereist een echte persoonsensor van de camera of een herkenningsdienst.
3. Kies **Elke dag** en vul bij **Van** 23.00 en bij **Tot** 06.00 in. De dagen gelden voor het begin van het tijdvak. Maandagavond loopt dus door tot dinsdagochtend. Met **+ Tijdvak** kun je maximaal acht tijdvakken per functie maken.
4. Kies **Bewaar voorstel** en zo nodig **Bevestigen**. Kies **Maak automatisering → Kopieer YAML**. Dit is de tekst waarmee je de regel in Home Assistant instelt.
5. Open **Home Assistant → Instellingen → Automatiseringen en scènes**. Maak een lege automatisering, kies in het menu **Bewerken in YAML**, plak de tekst en controleer de namen. Bewaar en activeer de regel. Herhaal voor elke gewenste functie, met een afzonderlijke automatisering per camera en functie.
6. Test met een kort tijdvak dat nu actief is. Laat de sensor van uit naar aan gaan en bekijk in Home Assistant de uitvoeringsgeschiedenis onder **Traces**. De knop om acties handmatig uit te voeren simuleert deze overgang niet. Controleer je melding of het opgenomen bestand. Zet het gewenste schema terug en vervang de testregel.

**Aanpassen of stoppen** · Vervang bij een wijziging ook de oude automatisering in Home Assistant. Een voorstel lokaal wissen schakelt de actieve regel niet uit. Schakel die in Home Assistant uit. Eenmaal ingesteld werkt de automatisering daar ook als de app gesloten is.

**Opnames en privacy** · Voor [camera.record](https://www.home-assistant.io/actions/camera.record/) heb je een geschikte stream en een beschrijfbare map `/media` in je eigen Home Assistant nodig. Het voorstel controleert of er nog 30 seconden in het schema passen. De werkelijke duur en audio hangen van de bron af. Kies zelf een stream zonder geluid als je dat wilt. Controleer de toegang tot de map, de vrije ruimte en je eigen bewaartermijn. Deze versie verwijdert geen beelden op een vast tijdstip. Activeer alleen regels die bij je woning passen.

## Toestellen toevoegen zonder Google

Kies **Mijn tools → ＋ Toestel toevoegen**. Dit kan ook via **IP & domotica**. Je hebt hiervoor geen Google-account nodig. Sommige apparaten gebruiken wel een eigen bridge, app of account.

| Toestel | Android | Windows en Mac | iPhone en iPad |
| --- | --- | --- | --- |
| [Qbus, Niko Home Control I en II, IPBuilding IPBox](#lokale-domotica) | Lokaal met de juiste controller of gateway | Lokaal met de juiste controller of gateway | Via Home Assistant |
| Philips Hue, Shelly Gen2+ en HomeWizard P1 | Rechtstreeks op je thuisnetwerk | Rechtstreeks op je thuisnetwerk | Via je eigen Home Assistant |
| Tuya / Smart Life | Via Home Assistant | Lokaal voor ondersteunde modellen of via Home Assistant | Via Home Assistant |
| Camera, deurbel en thermostaat | Via Home Assistant | Op Windows ook een [vrije HomeKit-thermostaat](#thermostaat-via-homekit). Anders via Home Assistant | Via Home Assistant met HTTPS |

### Je eerste apparaat

Geef je woning een naam en kies **Mijn huis openen** op Android, Windows of Mac. Verbind je telefoon, tablet of computer met het thuisnetwerk van je apparaten. Kies bij **Toestel toevoegen** het merk.

- **Shelly Gen2+** · Vul een naam in, bijvoorbeeld *Leeslamp*, en het lokale IPv4-adres, bijvoorbeeld `192.168.1.40`. Neem het echte adres uit de Shelly-app of je router. Kies het type en het kanaal, meestal `0`. Laat de app de verbinding testen. De directe koppeling ondersteunt lokale bediening zonder aanmelding.
- **Philips Hue** · Kies **Bridge-adres instellen** als het adres nog ontbreekt. Vul het adres van je Hue Bridge in en bewaar de woning. Druk kort op de ronde knop van de bridge en kies binnen 30 seconden **Hue koppelen**. Al verbonden? Kies **Hue-apparaten ophalen** om nieuwe lampen te zien.
- **HomeWizard P1** · Zet de lokale API aan in HomeWizard Energy. Kies **Zoek meter** of vul het lokale adres in. Kies **Test meter** en bewaar de woning.
- **Tuya / Smart Life** · Op Windows en Mac heb je voor een geschikt toestel ook het apparaat-ID, de lokale sleutel, de protocolversie en het aan/uit-datapunt nodig. Bewaar de sleutel privé.
- **Home Assistant** · Voeg je toestel eerst toe in je eigen Home Assistant. Open **Koppelingen**, verbind je woning en kies de apparaten die je wilt zien. Op iPhone en iPad kies je in de webapp je eigen HTTPS-verbinding. [Lees de uitleg over koppelingen](#cameras-deurbel-en-verwarming).

### Je camera staat al in de app

Open **Mijn tools → IP & domotica → + Camera met IP**. Vul een naam in. Kies de gekoppelde camera bij **Bron uit je woning** en laat adres, poort en streampad leeg. Kies **Bewaren**. Alleen een IP-adres bewaren maakt nog geen videoverbinding. Controleer het beeld eerst in Home Assistant.

**Geen verbinding?** Controleer het thuisnetwerk en het adres bij het apparaat. Vul alleen het IPv4-adres in het adresveld in. Kijk bij **Bronnen vernieuwen** of je toestel beschikbaar is. Elk toestel met Eigen Woning bewaart zijn eigen instellingen. Herhaal de koppeling op een tweede toestel.

## Je eigen server of NAS toevoegen

1. Verbind je toestel met je thuisnetwerk. Zoek het lokale IPv4-adres op in de app van je server of in de apparatenlijst van je router.
2. Open **Mijn tools → IP & domotica → + Server of NAS**. Geef de koppeling een naam, bijvoorbeeld *Opslag boven*.
3. Vul alleen het IP-adres in. Kies **Eigen server**, **NAS** of **Synology NAS**. Andere merken werken ook als ze een webpagina voor beheer hebben.
4. Kies het protocol van die pagina. Gebruik bij voorkeur **HTTPS**. Heeft de pagina een afwijkende poort, vul dan het poortnummer in het aparte vak in. Anders laat je dat vak leeg.
5. Bij **Bron uit je woning** kun je een bestaande Home Assistant-sensor selecteren. Kies **Geen statusbron** als je alleen een snelkoppeling wilt. Scrol zo nodig naar beneden en kies **Bewaren**.
6. Kies **Open beheer** in een ondersteunde browser. Op Android gebruik je **Adres kopiëren** en open je het adres in je browser. Meld je alleen aan op de vertrouwde beheerpagina van je server.

**Voorbeeld**  
Stel dat je eigen server op `https://192.168.1.50:8443` staat. Vul dan `192.168.1.50` in bij IP-adres, `8443` bij Poort en kies **HTTPS**. Neem voor je eigen woning het werkelijke adres over. Voer hier geen wachtwoord in.

| Wat je ziet | Wat je kunt doen |
| --- | --- |
| Adres bewaard · geen statusbron | De snelkoppeling is klaar. Voor een meting zoals vrije ruimte kies je **Wijzigen** en koppel je een beschikbare sensor uit Home Assistant. |
| Geen actuele bron | Controleer de meting eerst in Home Assistant. Vernieuw daarna je koppeling en selecteer de bron opnieuw. |
| Het adres wordt geweigerd | Gebruik een privé-IPv4-adres uit de reeksen `10.x.x.x`, `172.16.x.x` tot en met `172.31.x.x` of `192.168.x.x`. Laat de protocolnaam, schuine streep en eventuele poort weg uit het adresveld. |
| De beheerpagina opent niet | Controleer wifi, adres, protocol en poort. Controleer bij een certificaatwaarschuwing eerst de instellingen met de beheerder. |

**Later aanpassen**  
Open **Mijn tools → IP & domotica**, kies **Wijzigen** bij je server en daarna **Bewaren** of **Verwijderen**. Bij verwijderen verdwijnt alleen de koppeling op dit toestel. Je bestanden blijven op de server. Herhaal de stappen op elk toestel waarop je de server wilt zien.

## Kerstthema

Open **Mijn huis instellen** op Windows, Mac of Android. Open op iPhone of iPad **Jouw woning**. Kies bij **Kerstthema** of je de dennentakken en lichtjes wilt tonen. Automatisch volgt de datum op je toestel, van 1 december tot en met 6 januari. Kies aan of uit om zelf te beslissen. Elk scherm onthoudt zijn eigen keuze als lokale opslag beschikbaar is. De dag- en nachtweergave blijven apart instelbaar.

## Een extra uur verwarmen

Open **Mijn tools → Verwarming → Thermostaat bedienen** om je thermostaat zoals gewoonlijk te gebruiken. De optionele instelhulp eronder maakt een regel voor je eigen Home Assistant. Ze gebruikt alleen de drie namen die je invult. Kopiëren activeert niets.

### Wanneer past dit bij je woning?

Gebruik de regel voor één thermostaat met de standen **Uit** en **Verwarmen**. De regel bewaakt de eindtijd. Je bestaande programma blijft verantwoordelijk voor het starten van je normale blokken en de gewenste temperatuur. De weekuren in de helper moeten dus overeenkomen met de blokken waarin je wilt verwarmen. Controleer vooraf andere programma’s en vorstbeveiliging. Gebruik deze regel niet als ze noodzakelijke verwarming kan onderbreken.

1. Open in Home Assistant **Instellingen → Apparaten & diensten → Helpers**. Kies of maak een **Schema** met alle uren waarop je normaal mag verwarmen. Kies een aparte **Timer** van één uur en schakel herstellen na herstart in.
2. Zoek de volledige entiteits-ID van de thermostaat, het schema en de timer. Die beginnen met `climate.`, `schedule.` en `timer.`. Gebruik de waarden uit je eigen installatie. Deel geen toegangscode.
3. Vul ze in bij **Mijn tools → Verwarming**. Kies **Regel maken** en **Regel kopiëren**. Als je browser kopiëren blokkeert, kopieer je de geselecteerde tekst zelf.
4. Open in Home Assistant **Instellingen → Automatiseringen & scènes**. Maak een lege automatisering, open het menu en kies **Bewerken in YAML**. Vervang de lege inhoud door de regel. Controleer de namen en de uren voordat je opslaat. Gebruik één regel en één timer per thermostaat.
5. Test terwijl je thuis bent. Zet de thermostaat buiten een blok van Uit naar Verwarmen en kijk of de timer aftelt. Zet je vroeger uit, dan stopt de timer. De temperatuur wijzigen verlengt het uur niet. Begint een gepland blok, dan geldt het normale schema. Bij het einde van dat blok schakelt de regel uit.

Ook een start door een andere app kan als extra uur tellen. De regel kan de thermostaat buiten een blok uitschakelen als er geen timer loopt. Laat Home Assistant en de koppeling met de thermostaat beschikbaar. Na uitval kan een uitschakeling later plaatsvinden. Controleer de stand op de thermostaat bij een storing. Om de regeling te stoppen schakel je de automatisering uit en controleer je zelf de actuele stand.

## Wat veranderde er?

- **[5.6.12](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v5.6.12)** voegt de [Woningeditor](#woningeditor) toe voor kamers, verdiepingen, foto’s en gekoppelde lichtpunten en stopcontacten. De startschermen gebruiken hetzelfde voorbeeldhuis. Bij een onderbreking kun je [de weergave herstellen](#als-het-beeld-wegvalt).
- **[5.4.1](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v5.4.1)** groepeert [Mijn tools](#je-eigen-beginscherm-in-drie-stappen) per categorie, toont het aantal zoekresultaten en voegt **Alles tonen** toe. [Radio](#radio-bij-een-onderbreking) probeert bij een korte storing opnieuw verbinding te maken. Op Windows, Mac en Android leidt een onbereikbare meetdienst niet langer tegelijk tot een [P1-waarschuwing](#welke-melding-zie-je).
- **[5.0.1](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v5.0.1)** onthoudt het [radiovolume](#radiovolume) en de demping per toestel. Bij 0% kun je in de speler en de minispeler met één tik naar 25%.
- **[5.0](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v5.0)** brengt een eigen domoticaserver voor Windows en Mac. Maak lokale scènes en een weekklok, deel geselecteerde lampen en stekkers met Android en controleer opdrachten in het logboek. Op Windows kun je één vrije HomeKit-thermostaat rechtstreeks proberen. De webapp toont de stappen voor de computer.
- **[4.2](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v4.2)** voegt het kerstthema en een instelhulp voor een extra verwarmingsuur toe. Bij geblokkeerde opslag krijg je een specifieke melding voor snelkoppelingen, opstellingen en het maandbudget waar beschikbaar. Op smalle Android-schermen past de instelknop op twee regels.
- **[4.1](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v4.1)** geeft je een eigen [privacyvenster](#privacy-en-voorwaarden), lokale suggesties en uitleg bij foutcodes. Na een mislukte opdracht bij lokale domotica blijven de namen zichtbaar en staat de stand op onbekend. Kies **Vernieuwen** voor je opnieuw schakelt. De bediening heeft duidelijkere namen voor schermlezers en behoudt de toetsenbordfocus bij verversen.

- **[4.0](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v4.0)** voegt [Lokale domotica](#lokale-domotica) toe op Windows, Mac en Android. Verbind Qbus via de lokale MQTT-server, Niko I via de controller, Niko II via de Hobby API en IPBuilding via de IPBox. Bedien geschikte uitgangen en lees de stand terug. Op iPhone en iPad gebruik je de merkhandleiding voor Home Assistant.

- **[3.5](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v3.5)** voegt **Cameraschema’s** toe voor beweging, persoonsmeldingen en opnamevoorstellen in Home Assistant. Op Android kun je via je eigen Home Assistant een zender op de tablet starten of pauzeren en een tweede HTTPS-adres voor buitenshuis instellen. De bediening op afstand staat standaard uit.

- **[3.4](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v3.4)** brengt **Toestel toevoegen** naar Mijn tools. Je ziet meteen welke merken je lokaal kunt koppelen en wanneer je Home Assistant nodig hebt. Een al gekoppelde camera kun je kiezen zonder het adres opnieuw in te vullen. De app toont een opgeslagen Hue Bridge meteen, respecteert een gewiste statusbron en laat je opnieuw bewaren na een opslagfout.
- **[3.3](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v3.3)** voegt de lokale servers en NAS-apparaten toe. Je kunt meerdere adressen bewaren, wijzigen en verwijderen en per server een statusbron kiezen.
- **[3.2](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v3.2)** bracht IP & domotica, de radiominispeler en extra mogelijkheden voor camera’s, tv en audio.
- **[3.1](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v3.1)** introduceerde Mijn tools en snelkoppelingen naar je favorieten.

[Alle versies en wijzigingen bekijken](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases)

## Andere mogelijkheden

Tijdens het luisteren houdt de **minispeler** de zender in beeld. Je kunt je huis bedienen, pauzeren en de speler verplaatsen. Je hebt internet nodig. De tablet met Eigen Woning ontvangt de radiostream rechtstreeks. De studio opent in de speler van de omroep.

### Niko II en Qbus

Voor een rechtstreekse koppeling gebruik je [Lokale domotica](#lokale-domotica). De stappen hieronder beschrijven de bestaande **Home Assistant-route** voor wie die verkiest.

- Voor **Niko Home Control II** activeer je de [Hobby API bij Niko](https://guide.niko.eu/nl/connhc2/lv/hobby-api). Gebruik bijvoorbeeld de [Home Assistant-integratie voor generatie II](https://github.com/joleys/niko-home-control-II). Vul je persoonlijke toegang uitsluitend in bij die integratie. Selecteer in Mijn tools → IP & domotica het type Niko Home Control II en koppel je apparaten aan de ingelezen bronnen. De knop voor generatie I werkt alleen bij een controller van generatie I.
- Voor een **Qbus CTD** gebruik je de [lokale Qbus MQTT-gateway](https://github.com/Qbus-iot/qbus-mqttgw) op een geschikte Linux-host, met een eigen MQTT-server. Koppel die server in Home Assistant via MQTT en voeg [Qbus](https://www.home-assistant.io/integrations/qbus/) toe. Kies daarna per lamp of schakelaar Qbus en de juiste bron. Het adres van de controller alleen volstaat hiervoor niet.

Op Windows, Mac en Android kun je voor deze Home Assistant-route ook **Mijn tools → IP & domotica → Domotica** kiezen. Vul het adres van je eigen controller in en kies **Verbinden via IP**. Controleer het adres voordat je de installatie in Home Assistant bevestigt. Dit werkt voor Niko Home Control I op poort 8000 en voor IPBuilding met de al geïnstalleerde community-integratie op poort 30200. Home Assistant controleert je rechten en de controller. Kies daarna je apparaten bij Koppelingen. Met **Bewaren** bewaar je alleen een lokale vermelding.

In **Mijn tools** vind je ook deze mogelijkheden. De bestaande favorieten blijven op je toestel.

- **IP & domotica** bewaart een naam, een lokaal IPv4-adres en eventueel een poort. Kies bij een IP-camera het juiste protocol. Kopieer de host voor [ONVIF](https://www.home-assistant.io/integrations/onvif/) of de streambron voor [Generic Camera](https://www.home-assistant.io/integrations/generic/). Vul wachtwoorden alleen in bij Home Assistant. Controleer het beeld daar, kies de camera onder Camera’s en wijs de videobron toe via **Wijzigen**. Een opgeslagen adres is nog geen liveverbinding. De kijker probeert een onderbroken stream opnieuw te openen. Een bewust gestopte camera blijft dicht.
- Voor [Niko Home Control I](https://www.home-assistant.io/integrations/niko_home_control/) gebruik je de Home Assistant-integratie. Voor [Niko II](https://guide.niko.eu/nl/connhc2/lv/hobby-api) heb je een passende koppeling met de Hobby API nodig. [IPBuilding](https://github.com/markminnoye/HA-IPBuilding) werkt via een aparte community-integratie voor de IPBox. [Qbus](https://www.home-assistant.io/integrations/qbus/) gebruikt een MQTT-gateway. Kies zelf een beschikbare bron per apparaat. Deze hulpmiddelen installeren geen integraties op je controller.
- **Tv & audio** toont toegestane mediaspelers uit je Home Assistant. Gebruik daarvoor bijvoorbeeld Google Cast of de integratie van je tv-merk. Selecteer de speler bij Koppelingen. Afspelen en pauzeren hangen af van je apparaat. Voor **Muziek & Bluetooth** koppel je je speaker eerst in de systeeminstellingen. Spotify, SoundCloud en andere diensten openen in hun eigen speler. Abonnementen en aanmeldingen blijven bij de aanbieder.
- **Persoonsmelding** maakt een voorstel voor een Home Assistant-automatisering. Controleer en bewaar de YAML zelf in Home Assistant. Voor een gesproken waarschuwing heb je een ondersteunde luidspreker en spraakdienst nodig. Je hebt ook een persoonsdetector, gekoppelde telefoon en betrouwbare aanwezigheid per bewoner nodig. De regel blijft stil als een bron ontbreekt of de afwezigheid onzeker is. Geen automatische activering bij het installeren.


## Je eigen beginscherm in drie stappen

1. Open **Mijn tools → Alle tools**. Kies **Woning**, **Energie**, **Dagelijks**, **Media** of **Techniek**. Typ een naam in **Zoek een tool** om binnen je keuze te zoeken. Boven de lijst staat hoeveel tools er overblijven.
2. Tik op **+** bij de tools die je vaak gebruikt. Met het vinkje haal je een snelkoppeling weer weg. De instellingen van het apparaat blijven bewaard.
3. Tik op **Mijn keuze** om de favorieten van dit toestel te zien. Tik op de naam om een tool te openen. Ga terug naar de lijst en kies **Sluiten** om het menu te sluiten.

**Waar zijn mijn knoppen?** Tijdens het zoeken en filteren verdwijnen de extra snelkoppelingen tijdelijk uit beeld. Tik op **Alles tonen** om de volledige lijst en snelkoppelingen te herstellen. Je favorieten blijven staan.

![Voorbeeld van het dashboard met vier vastgezette tools](https://raw.githubusercontent.com/portalpctechnieken-source/portalpctechnieken-source/main/beelden/voorbeeld-31.png)

*Voorbeeld met fictieve metingen. Je eigen woning begint leeg.* [Bekijk de telefoonweergave](https://raw.githubusercontent.com/portalpctechnieken-source/portalpctechnieken-source/main/beelden/telefoon-31.png).

![Het menu Mijn tools met Media geselecteerd. Onder de zoekbalk staan Radio, Kijkradio en TV en YouTube.](handleiding/mijn-tools-541.png)

*De webapp met het filter Media. Tik op het plusteken naast Radio om de speler aan je favorieten toe te voegen. Het aantal tools verschilt per platform.*

### Wat kun je toevoegen?

| In Mijn tools | Zo gebruik je het |
| --- | --- |
| Woning | Teken kamers in de [Woningeditor](#woningeditor). Bekijk je camera’s, kies een deurbel of verbind een thermostaat. Voeg lampen en stekkers toe en stel voor een gekozen Home Assistant-lamp een schema in. |
| Energie | Stel je P1-meter, tarieven en piekmelding in. Volg de opbrengst van je zonnepanelen of de lading van je thuisbatterij via je eigen sensoren. |
| Dagelijks | Voeg boodschappen, afspraken en terugkerende afvalophalingen toe. Kies bij **Automatiseringen** een sensor en een voorwaarde voor een melding. |
| Media | Kies uit 20 [VRT-radiostreams](https://www.vrt.be/nl/ons-aanbod/streamingslinks-radio) en bewaar favorieten. Kijkradio, tv en YouTube openen bij de aanbieder, die soms vraagt om aan te melden. |
| Techniek | Maak een paneel voor je 3D-printer, computer, server of andere sensoren. Bekijk je verbinding, controleer op updates of stel een foutmelding op. |

**Voorbeeld voor een 3D-printer** · Voeg eerst de printer toe aan je eigen Home Assistant. Kies **Mijn tools → Techniek → 3D-printer**. Geef het paneel een naam en kies bijvoorbeeld voortgang, temperatuur en resterende tijd. Alleen beschikbare metingen worden getoond. Selecteer de camera eerst bij **Camera’s**. Je kunt meerdere opstellingen bewaren.

**Wat blijft lokaal?** Je keuzes blijven in de app of browser op dit toestel. Je kiest zelf je bronnen. Een paneel voor een printer, server, batterij of zonnepanelen leest de waarden die jouw Home Assistant doorgeeft. Het installeert geen meetsoftware op een ander apparaat.

**Wanneer werken meldingen?** Houd het dashboard zichtbaar voor de lichtschema’s, de afvalherinnering en de sensormeldingen. Voor apparaten is ook verbinding met Home Assistant nodig. Gemiste schakelmomenten worden overgeslagen. Gebruik voor beweging een eigen bewegingssensor en een melding onder **Automatiseringen**. Bij **Beweging** vind je de lokale geschiedenis van gebeurtenissen, maximaal 150 regels over de laatste 7 dagen. Er is geen permanente video-opslag in deze tool. Voor de deurbel op Android gelden de afzonderlijke stappen hieronder.

**Verschillen per toestel** · Windows, Android en Mac hebben 28 keuzes, waaronder de spraakassistent en opdrachten via Google Home. De webapp voor iPhone en iPad heeft er 26 en gebruikt de ingebouwde boodschappenlijst onder **Meer**. Bij **Maandbudget** tonen Windows en Android je dagbedrag en de gemeten kosten van vandaag. Mac en de Apple-webapp gebruiken hun eigen maandoverzicht.

**Een probleem melden** · Vertel wat je deed en welk toestel je gebruikt. Deel alleen een uitsnede van de foutmelding. Maak namen, adressen, camerabeelden, QR-codes en toegangscodes onleesbaar. Een melding op GitHub is openbaar.

## Zelf een camera toevoegen

1. Controleer in je eigen Home Assistant of de camera beeld geeft. Ontbreekt de camera, voeg dan eerst de integratie van de fabrikant toe. Je hebt hiervoor geen P1-meter nodig.
2. Geef je woning een naam en kies **Mijn huis openen**. Kies **Camera’s** en koppel je Home Assistant. Hieronder staat [hoe je die verbinding instelt](#cameras-deurbel-en-verwarming). Op iPhone en iPad gebruik je [aanmelden via Safari](#iphone-en-ipad).
3. Kies **Camera toevoegen**. Kies je camera, geef ze een herkenbare naam en bevestig. Test het beeld voordat je de deurbel instelt. Verschijnt de camera niet, controleer of dezelfde Home Assistant-gebruiker toegang heeft tot die camera.
4. Via **Camera’s** beheer je de weergave per toestel. De naam in Home Assistant blijft behouden. Je kunt later opnieuw een camera selecteren.

Op Windows, Mac en Android kun je maximaal vier beelden per pagina combineren. Bij geschikte livevideo kan **Clip opnemen** maximaal 30 seconden zonder geluid terugspelen. Zo’n clip blijft tijdelijk in het geheugen en verdwijnt als je de kijker sluit. De openbare app maakt geen automatisch opnamearchief. De webapp voor iPhone en iPad gebruikt één speler en bewaart je camerakeuze per server in die browser.

**Mijn signalen** kan op Windows, Mac en Android een melding geven als de P1-meting langere tijd wegvalt of de actuele afname je gekozen grens bereikt. Kies zelf of nieuwe waarschuwingen voorgelezen worden. Laat het dashboard open. De actuele afname verschilt van het kwartiergemiddelde.

## iPhone en iPad

Voor Qbus, Niko Home Control en IPBuilding volg je de [merkhandleiding via Home Assistant](#domotica-via-home-assistant). De webapp bedient die installaties via je eigen Home Assistant.

[Open Mijn Huis 3D in Safari](https://portalpctechnieken-source.github.io/mijn-huis-3d/) of scan de QR-code met de camera van je iPhone of iPad.

<a href="https://portalpctechnieken-source.github.io/mijn-huis-3d/"><img src="https://portalpctechnieken-source.github.io/mijn-huis-3d/install.png" alt="QR-code voor Mijn Huis 3D op iPhone en iPad" width="160" height="160"></a>

1. Tik in Safari op de deelknop. Bij sommige tabbladindelingen staat **Deel** onder **Meer**.
2. Kies **Zet op beginscherm**, schakel **Open als webapp** in als je die optie ziet en tik op **Voeg toe**.
3. Start de app via het nieuwe huisicoon. Stel je woning daar in. Safari en het pictogram kunnen afzonderlijke gegevens bewaren.

Meer uitleg van Apple vind je voor [iPhone](https://support.apple.com/nl-nl/guide/iphone/iphea86e5236/ios) en [iPad](https://support.apple.com/nl-be/guide/ipad/ipad8f1f7a29/ipados).

**Zonder koppeling** kun je het 3D-huis draaien, dag en nacht kiezen en je boodschappen en agenda bijhouden. Na de eerste volledige laadbeurt zijn de schermen ook zonder internet te openen. Je voorkeuren en lijsten blijven in de browseropslag op het toestel. Wissen van deze opslag verwijdert die gegevens.

**Voor livegegevens** kies je **Koppelen**. Vul alleen het HTTPS-adres van je eigen Home Assistant met een geldig certificaat in. Je meldt je bij Home Assistant zelf aan. De verbinding loopt rechtstreeks vanuit je browser. Je hebt geen koppelcode van de Windows-pc nodig. De webapp houdt de toegang alleen in het geheugen. Na opnieuw starten kan aanmelden opnieuw nodig zijn. Lukt het terugkeren vanuit de beginschermapp niet, open de webapp dan in Safari en meld je daar opnieuw aan.

- Bij **Apparaten** bedien je gekoppelde lampen en schakelaars en stel je een geschikte thermostaat in.
- Bij **Energie → Instellen** kies je sensoren die al in Home Assistant staan, bijvoorbeeld van een P1-meter. Vul je eigen tarieven en maandbudget in. De kosten beginnen bij de eerste beschikbare beginstanden. De piekgrens staat standaard op 3 kW. Houd de app open voor piekmeldingen.
- Bij **Camera’s** werkt livebeeld met een geschikte HLS-stream. Geluid en zwevend beeld hangen af van je camera en Safari. Als terugval kan de app foto’s verversen als je server dit toestaat.

Dit is een webapp in testfase. De onderstaande instructies voor de APK, Windows, Mac, rechtstreeks zoeken naar een P1-meter en het gebruik van een langdurig toegangstoken gelden alleen voor de genoemde andere platformen.

### Deurbel op iPhone en iPad

**Met Mijn Huis 3D open** verschijnt de camera bij een druk op de bel. De webapp houdt de camera gesloten bij het laden van de eerste status of na opnieuw verbinden.

1. Koppel je eigen Home Assistant. Open **Camera’s → Bij aanbellen**. Kies de drukknop van de bel en de bijbehorende camera. Als de gekozen gebeurtenis ook beweging doorgeeft, vul dan bij **Soort gebeurtenis** de exacte waarde voor aanbellen in.
2. Tik op **Bewaren en geluid activeren** en daarna op **Test beeld en geluid**. Test de stem met iemand bij de deur. Je camera moet een HLS-stream met audio doorgeven. [Safari kan een tik vragen](https://webkit.org/blog/6784/new-video-policies-for-ios/) op **Persoon horen**. Een camerafoto heeft geen geluid. Tik na het herstarten van de app opnieuw op **Test beeld en geluid**.
3. Gebruik op een vaste iPad **Wandstand aanzetten** om het scherm wakker te houden zolang de app vooraan staat. Gebruik bij voorkeur een lader. Het scherm blijft hierbij ontgrendeld. Bij verbergen van de webapp stopt het camerabeeld.

**Op het vergrendelscherm** kan de [Home Assistant-app](https://apps.apple.com/app/home-assistant/id1099568401) een melding met geluid tonen, ook als de webapp gesloten is. iOS bepaalt of het scherm oplicht. De webapp kan je toestel niet ontgrendelen of de stem van je bezoeker afspelen terwijl het scherm vergrendeld is.

1. Open de Home Assistant-app op elk toestel, koppel je eigen server en geef toestemming voor meldingen op het toegangsscherm en voor geluid.
2. [Importeer de deurbelautomatisering in Home Assistant](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fportalpctechnieken-source%2Fmijn-huis-3d%2Fblob%2Fgh-pages%2Fdeurbel-ios.yaml) vanaf versie 2024.10. Je kunt ook [het bestand op GitHub bekijken](https://github.com/portalpctechnieken-source/mijn-huis-3d/blob/gh-pages/deurbel-ios.yaml).
3. Maak één automatisering per toestel. Kies de drukknop, eventueel het gebeurtenistype, de camera en de ontvangende iPhone of iPad. Het cameravoorbeeld staat standaard uit voor je privacy. Wie je toegangsscherm kan zien, kan mogelijk ook het voorbeeld zien.
4. Sla op en druk op de echte bel. Handmatig uitvoeren verstuurt geen melding. Bij ingeschakeld voorbeeld kun je [de melding ingedrukt houden voor livebeeld als de camera MJPEG ondersteunt](https://companion.home-assistant.io/docs/notifications/dynamic-content/). Controleer bij problemen ook Focus en de geluidsinstellingen.

**Uitzetten** doe je in de webapp met **Bel uitzetten in deze app**. Schakel de aparte melding uit in Home Assistant bij **Automatiseringen**.

## Privacy en voorwaarden

Je vindt dit venster direct in **Mijn tools**. Gebruik **Mijn keuzes** om zelf te beslissen.

1. Zet **Leer op dit toestel** aan als je sneller naar veelgebruikte tools wilt. Open bijvoorbeeld twee keer **Huiscontrole** via Mijn tools. Bij je volgende bezoek staat bovenaan een extra rij met maximaal drie suggesties. Je vastgezette favorieten blijven staan.
2. Kies **Voorkeuren wissen** om opnieuw te beginnen. Schakel leren uit om de scores te wissen en het leren te stoppen. Je hoeft op geen enkel toestel deel te nemen.
3. Bij een herkende fout zie je onder **Mijn keuzes** een uitleg en een voorstel. Wil je helpen, bekijk dan de getoonde regel met foutcodes. Vink voor die ene bijdrage het vakje aan en kies **E-mail opstellen**. Controleer je handtekening en beslis in je mailapp of je verzendt. Er gaan geen gebruiksscores mee.
4. Via **Foutcodes wissen** wis je de tijdelijke log. Je kunt ook **Fout melden** gebruiken om apart hulp te vragen. Plaats geen foutlog op de openbare GitHub-pagina.

PortalPC telt vrijwillig ingestuurde codes na controle per soort op. Vanaf vijf vermeldingen kan de bijbehorende uitleg bij de drie tips in een volgende uitgave komen. Dit gaat om meldingen, niet om unieke personen. De app installeert hierdoor zelf geen software en voert geen opdrachten uit op je apparaten.

[Officiële bedrijfsgegevens bij de KBO](https://kbopub.economie.fgov.be/kbopub/zoeknummerform.html?nummer=0742839559) · [Contact met PortalPC](mailto:info@portalpc.be)

## Privacy

**Woningeditor** · Het plan, de gebruikte foto’s en de koppelingen tussen punten en toestellen blijven in het app- of browserprofiel waarin je het ontwerp maakt. Wie hetzelfde profiel gebruikt, kan ze bekijken. Bij het wissen van de appgegevens of browseropslag kan het ontwerp verdwijnen. De [uitleg over opslag](#waar-staat-mijn-ontwerp) helpt je dit te voorkomen.

**Domoticaserver** · De computer bewaart je regels, de laatste uitvoering per regel en maximaal 100 logboekregels lokaal. De laatste 25 staan in het scherm. Bij delen kunnen alle gekoppelde Android-toestellen de gekozen namen, toestellen en standen opvragen en schakelen. De lokale netwerkdienst staat standaard uit. De tijdelijke code vervalt na gebruik of na vijf minuten. Op Android beschermt de systeemkluis de toegangssleutel. Met **Alle koppelingen intrekken** maak je de toegang ongeldig. De Windows-proef bewaart de HomeKit-koppeling versleuteld onder je eigen Windows-account. Deze functies versturen je gegevens niet naar PortalPC of GitHub.

**Wie beheert de gegevens?** · Portal Pc (PortalPC Technieken), België · btw BE 0742.839.559 · info@portalpc.be. Bedrijfsgegevens en vestiging vind je in KBO Public Search via ondernemingsnummer 0742839559. Editie 4.1 · 22 december 2026.

**Jouw woning** · Instellingen, koppelingen en metingen staan op je toestel, je eigen server of bij de diensten die je kiest. Wie toegang heeft tot hetzelfde gebruikersprofiel kan ook de lokale suggesties zien. Beveilig je toestellen. Je blijft zelf verantwoordelijk voor gepast gebruik van beelden en opnames.

**Persoonlijke suggesties** · Alleen als je dit aanzet, bewaart de app op dit toestel een afnemende score per tool die je via Mijn tools opent. Geen tijdstippen, inhoud of bedieningsopdrachten. De scores verdwijnen bij uitschakelen, wissen of verwijderen van de appgegevens. De app stuurt de scores nergens naartoe.

**Fout melden of helpen verbeteren** · De laatste acht foutcodes en hun tijdstip blijven in het geheugen tot je de pagina herlaadt, de log wist of de app afsluit. Via Fout melden kun je een voorbeeld met tijd, onderwerp, platform en versie sturen voor ondersteuning. Om te helpen verbeteren stuur je apart, per keer met je toestemming, alleen de getoonde codes met een vaste aanduiding. Er is geen automatische verzending.

**Wat PortalPC ontvangt** · Je maildienst en die van PortalPC verwerken e-mail. PortalPC ziet ook de afzender en eventuele handtekening. Een mail is dus niet anoniem. Controleer je concept en verwijder extra tekst. Deel geen beelden, adressen, sleutels of wachtwoorden. PortalPC behandelt een hulpvraag om je te antwoorden en gebruikt alleen apart aangeboden verbetercodes om hulp te rangschikken.

**Bewaren en intrekken** · PortalPC verwijdert verbetermails na verwerking en supportmails na afhandeling, behoudens wettelijke bewaarplichten. De verbeterlijst bevat enkel totalen per vaste code zonder koppeling aan afzenders. Deze totalen blijven bruikbaar voor volgende versies. Je kunt toestemming op elk moment intrekken via info@portalpc.be. Dit verandert eerdere rechtmatige verwerking niet. Uit samengevoegde totalen kan PortalPC jouw bijdrage niet afzonderen.

**Je rechten** · Vraag via info@portalpc.be om inzage, correctie, verwijdering, beperking, bezwaar of overdracht waar van toepassing. Je kunt een klacht indienen bij de Belgische Gegevensbeschermingsautoriteit via gegevensbeschermingsautoriteit.be. Je kunt alle gewone functies blijven gebruiken zonder aan verbetering mee te doen.

**Externe diensten** · De webapp en updatecontrole maken verbinding met GitHub. Je gekozen radio, weer, spraak, clouddiensten en apparaatkoppelingen kunnen eigen gegevens verwerken, zoals je netwerkadres. Raadpleeg de uitleg van de betreffende dienst voor ontvangers, eventuele doorgifte buiten de EER en bewaartermijnen. Plaats geen privégegevens in openbare GitHub-meldingen.

## Algemene voorwaarden

**Aanbieder en gebruik** · Portal Pc (PortalPC Technieken) · btw BE 0742.839.559 · België · info@portalpc.be. Editie 4.1 van 22 december 2026. Je mag Mijn Huis 3D voor eigen gebruik installeren en gebruiken op toestellen en installaties waarvoor je toestemming hebt. Delen van foutcodes en persoonlijke suggesties zijn vrijwillig.

**Veilig bedienen** · Test elke koppeling en elk schema eerst onder toezicht. Controleer de werkelijke stand op het toestel. Verouderde metingen, onderbroken verbindingen en wijzigingen bij leveranciers kunnen de werking beïnvloeden. Zorg dat je installatie ook handmatig en veilig te bedienen blijft.

**Camera’s en veiligheid** · Respecteer privacy, informeer betrokkenen waar nodig en beperk opnames en toegang. Gebruik de app alleen als extra hulpmiddel naast de vereiste rookmelders, beveiliging en veiligheidsvoorzieningen. Beeldanalyse en meldingen kunnen iets missen of een vals alarm geven.

**Updates en rechten** · Bewaar een eigen back-up voor een update. Download officiële versies bij PortalPC op GitHub. De makers behouden hun rechten. Licenties van meegeleverde onderdelen en wettelijke rechten blijven gelden. Je mag een aangepaste uitgave niet als een officiële versie van PortalPC presenteren.

**Problemen en aansprakelijkheid** · Meld fouten via info@portalpc.be en geef alleen noodzakelijke informatie. Voor zover wettelijk toegestaan is PortalPC niet verantwoordelijk voor schade die uitsluitend voortkomt uit onbevoegd gebruik, externe storingen of een foutieve installatie door de gebruiker. Dwingende aansprakelijkheid, garanties en consumentenrechten blijven onverkort gelden.

**Wijzigingen** · Bij een nieuwe versie beschrijft PortalPC belangrijke wijzigingen in de handleiding. Een nieuw gebruik van vrijwillig gedeelde gegevens vereist een aparte keuze. Deze tekst verleent op zichzelf geen toestemming om gegevens te delen.

[Belgische Gegevensbeschermingsautoriteit](https://www.gegevensbeschermingsautoriteit.be/burger) · [Toestemming en intrekken](https://www.gegevensbeschermingsautoriteit.be/professioneel/avg/rechtsgronden/toestemming) · [Consumentenrechten](https://economie.fgov.be/nl/themas/verkoop/contracten/onrechtmatige-bedingen)

## Fout melden

### Een fout of idee delen op GitHub

Bekijk [de bestaande meldingen](https://github.com/portalpctechnieken-source/mijn-huis-3d/issues?q=is%3Aissue) en voeg je ervaring toe als iemand hetzelfde probleem heeft. Anders kun je [een nieuwe melding openen](https://github.com/portalpctechnieken-source/mijn-huis-3d/issues/new). Vermeld bij voorkeur de volgende gegevens.

- De appversie en het soort toestel, bijvoorbeeld Android-tablet of Windows-pc
- De knop of het onderdeel dat je gebruikte
- Wat je verwachtte en wat er gebeurde
- De foutcode of een bijgesneden schermafbeelding zonder privégegevens

**GitHub is openbaar.** Deel geen wachtwoorden, codes, IP-adressen, camerabeelden, serienummers of volledige logbestanden. Stuur voor privéondersteuning een gecontroleerd foutbericht via de app.

### Een gecontroleerd foutbericht per e-mail versturen

Kies **Mijn huis instellen → Fout melden** in de Windows-, Mac- of Android-app. Op iPhone en iPad staat **Fout melden** onder **Meer** en bij het tandwiel.

1. Kies het onderdeel waar het misgaat. Het voorbeeld toont precies welke tekst de app klaarzet.
2. Bekijk de laatste acht foutcodes van deze sessie met de tijd op het toestel. Bij de codes zie je in de app een korte uitleg. Woningnamen, netwerkadressen, toegangsgegevens, camerabeelden en verbruikswaarden blijven buiten het bericht.
3. Kies **E-mail opstellen** om je mailapp te openen. Je beslist zelf of je iets verstuurt. Controleer je handtekening en stuur geen wachtwoorden of privébeelden mee. De ontvanger ziet je afzenderadres.
4. Werkt je mailapp niet? Kies **Log kopiëren** en plak de tekst zelf in een bericht naar [info@portalpc.be](mailto:info@portalpc.be). Met **Log wissen** maak je de lijst in de app leeg.

De app houdt alleen foutcodes bij in het geheugen. Sluiten of opnieuw laden wist ze. De app verstuurt geen automatische foutrapporten.

## Bijwerken vanaf een eerdere versie

**Bijwerken naar 5.6.12** · Bewaar eerst een back-up van je instellingen. Gebruik de [download voor jouw toestel](#download-versie-5612) en behoud je gebruikersprofiel. Wis de appgegevens of browseropslag niet. Werk de gsm en tablet elk apart bij als je beide gebruikt.

- **iPhone en iPad** · Open de webapp met internetverbinding en geef de update even tijd. Sluit de webapp daarna volledig en open ze opnieuw. Onder **Meer** zie je **Fout melden**.
- **Android** · Open de nieuwe APK op hetzelfde toestel en kies **Bijwerken**. Laat de bestaande app staan.
- **Windows** · Sluit Mijn Huis 3D en open de nieuwe installer. Gebruik dezelfde Windows-gebruiker en browser om je gegevens te behouden. Gebruik je de zip, pak die dan volledig uit in een aparte map. Vanaf 3.0 opent **Controleren op updates** in het startvenster het updatescherm. Kies **Nu controleren** en open zelf de aangeboden download.
- **Mac** · Stop Mijn Huis 3D, pak de Mac-zip uit en vervang de app in de map Apps. Gebruik dezelfde Mac-gebruiker en hetzelfde browserprofiel.

**Controle na het bijwerken** · Op Android, Windows en Mac staat de geïnstalleerde versie bij **Updates**. Controleer of je **5.6.12** ziet. Open op elk toestel **Mijn tools → Woningeditor**. Op iPhone en iPad kun je aan die nieuwe tool zien dat de webapp is vernieuwd. Ontbreekt de editor? Kies **Alle tools → Alles tonen** en zoek opnieuw op **Woningeditor**.

Vanaf versie 0.3 kun je via **Updates → Nu controleren** de laatste publicatie opvragen. Wil je automatisch een melding? Vink **Dagelijks controleren** aan. De app kijkt bij het openen en tijdens gebruik of de vorige controle minstens 24 uur geleden was. Een nieuw versienummer verschijnt bovenaan. Tik erop om de download te openen. Je beslist zelf of je de update installeert.

Ook zonder geopende app kun je via GitHub een seintje krijgen. Kies bovenaan deze pagina **Watch → Custom → Releases** en sla je keuze op. Hiervoor heb je een GitHub-account nodig. [Meldingen instellen op GitHub](https://docs.github.com/en/subscriptions-and-notifications/get-started/configuring-notifications).

## Eerste keer openen

**Android** · Open de gedownloade APK op je telefoon of tablet en volg de installatie op het scherm. Start **Mijn Huis 3D Eigen Woning**. Zonder computer kun je meteen beginnen. Alleen voor de afstandsbediening van de domoticaserver heb je een koppelcode nodig.

**Windows** · Open het installatiebestand en volg de stappen in het Nederlands. Start daarna **Mijn Huis 3D - Eigen Woning** via Start. Kies je voor de zip, gebruik dan **Alles uitpakken** en open **MijnHuis3D → MijnHuis.exe**. Laat de mappen `_internal` en `Licenties` bij het programma staan. Het dashboard opent in de browser. Houd het programmavenster open om metingen te verzamelen. Via **Dashboard openen** kom je terug als je de browser sluit. De Windows-app is niet digitaal ondertekend.

**Mac · testversie** · Pak de zip uit en zet **Mijn Huis 3D.app** in de map **Apps**. De app is op Windows samengesteld voor beide Mac-processors en nog niet getest op een echte Mac. De app heeft geen Apple Developer ID-handtekening of notarisatie. macOS kan het openen blokkeren. Lees [Apps veilig openen op je Mac](https://support.apple.com/nl-be/102445).

Bij het starten opent het dashboard in je standaardbrowser. Laat het kleine venster open om metingen te bewaren. Voor de deurbel houd je de Mac wakker en het tabblad zichtbaar. Met **Zwevend beeld** kun je geschikte livevideo in een eigen venster bekijken als je browser dat ondersteunt.

Onder **Grenzen instellen** kies je de piekgrens en een eigen maandbudget. De waarschuwing start standaard bij 3 kW. Het lopende kwartier heeft een aaneengesloten meetreeks nodig. Laat het dashboard open. De kostenraming gebruikt de beschikbare standen en je eigen tarieven. Bewaar de map `~/Library/Application Support/MijnHuis3D-EigenWoning` privé. De app gebruikt de macOS-sleutelhanger voor gekoppelde apparaten.

1. Geef je woning een naam. Je kunt de andere velden leeg laten.
2. Kies **Mijn huis openen**. Kies een eigen foto via **Huisfoto** op Android of **Mijn woning** op Windows of Mac.
3. Voeg later een meter of een Hue Bridge toe via **Mijn huis instellen**.

## Je HomeWizard P1-meter koppelen

1. Verbind je toestel en de HomeWizard Wi-Fi P1-meter met hetzelfde thuisnetwerk.
2. Open de HomeWizard Energy-app en schakel bij **Instellingen → Meters → je P1-meter** de lokale API in. Zie ook de [uitleg van HomeWizard](https://api-documentation.homewizard.com/docs/getting-started/).
3. Kies in Mijn Huis 3D **Mijn huis instellen → Zoek meter**. Selecteer de juiste meter. Verschijnt hij niet, vul dan zijn lokale IPv4-adres in zonder `http://` of poortnummer.
4. Tik op **Test meter**, controleer het vermogen en sla je instellingen op.

Deze versie gebruikt de lokale HomeWizard-API v1. Een USB-kabel, v2-token of P1-meter van een ander merk wordt niet ondersteund.

**Metingen lezen** · Positief vermogen is afname van het net. Negatief vermogen is teruglevering. De grafiek toont de laatste 24 uur met gemiddelden per minuut. Je kunt de metingen ook als CSV bewaren. Gas, water en fasen verschijnen als de meter die gegevens levert.

De app vraagt ongeveer elke vijf seconden een meting op. Laat op Android het dashboard zichtbaar om te blijven meten. Gemiste metingen worden niet aangevuld. De geschiedenis hoort bij het lokale adres van de meter. Exporteer je gegevens voor je van adres wisselt.

### Welke melding zie je?

Op Windows, Mac en Android staan de recente codes bij **Mijn huis instellen → Fout melden**. Kijk naar het tijdstip van de laatste code. Een eerdere fout kan na herstel nog in de lijst staan.

| Melding | Wat betekent dit? | Wat kun je doen? |
| --- | --- | --- |
| **NET-01** · Meetdienst niet bereikbaar | Het dashboard kreeg geen bruikbaar antwoord van de meetdienst. De toestand van de meter is op dat moment onbekend. | Controleer of de app nog draait. Laat op Windows of Mac ook het kleine startvenster open. Heropen het dashboard en controleer je verbinding. |
| **P1-01** · Metergegevens onderbroken | De meetdienst antwoordt, maar voor de ingestelde meter ontbreekt een actuele meting. | Controleer in HomeWizard Energy of het wattage verandert. Controleer daarna het lokale adres en de lokale API en kies **Test meter**. |
| **Laatste meting · niet live** | Je ziet de laatst ontvangen waarde. Het huidige verbruik kan anders zijn. | Wacht op een nieuwe meting. Zodra die binnenkomt, keert de actuele weergave vanzelf terug. |

## Tarieven voor stroom, gas en water

Open **Tarieven** bovenaan. Je kunt je eigen bedragen al opslaan voordat je de P1-meter koppelt. Gebruik euro's met een komma of een punt, met maximaal zes decimalen.

| Post | Wat vul je in? |
| --- | --- |
| Stroom | Prijs per afgenomen kWh |
| Teruglevering | Vergoeding per teruggeleverde kWh. Deze wordt afgetrokken. |
| Water | Prijs per m³, oftewel 1.000 liter |
| Gas | Kies euro per m³ of euro per kWh bij **Gasfactuur**. Bij kWh vul je ook de omrekeningsfactor in kWh per m³ in. |

Je vindt de factor op je gasafrekening. De app vermenigvuldigt de gasprijs per kWh met die factor en toont de uitkomst per m³. Lees de [uitleg van de CREG](https://www.creg.be/nl/a-z-index/omzetting-m3-gas-naar-kwh) over de omzetting.

Kies **Tarieven opslaan**. Een leeg veld blijft buiten de raming. Een nul is een geldig tarief. Wil je een prijs verwijderen? Wis het bedrag en sla opnieuw op. Prijzen worden bij deze woning op het toestel bewaard. Vul ze op elk ander toestel afzonderlijk in.

Onder **Vandaag gemeten → Kosten en tarieven** zie je de kosten per post. De app rekent met de huidige prijzen en de gemeten verschillen tussen de eerste en laatste stand van vandaag. Daarvoor zijn minstens twee actuele metingen op dezelfde dag nodig. Bij ontbrekende tarieven of meetgegevens zie je een gedeeltelijke raming. Voor water en gas moet je meter de bijbehorende tellerstanden doorgeven. Vaste kosten en niet-gemeten uren blijven buiten het totaal.

## Lampen en stopcontacten toevoegen

Kies **Mijn tools → ＋ Toestel toevoegen**. De bestaande route via **Apparaten** op Android of **Apparaten & verlichting** op Windows en Mac blijft beschikbaar.

| Systeem | Zo koppel je het |
| --- | --- |
| Philips Hue | Vul bij **Mijn huis instellen** het adres van je Hue Bridge in. Druk op de ronde knop van de bridge en kies binnen 30 seconden **Hue koppelen**. |
| Shelly Gen2 of nieuwer | Vul de naam, het lokale IPv4-adres, het type en het kanaal in. Het eerste kanaal is 0. De app ondersteunt lokale RPC zonder aanmelding. |
| Tuya of Smart Life · Windows en Mac | Voor ondersteunde lokale schakelaars heb je het apparaat-ID, de lokale sleutel, het IP-adres, de protocolversie en het aan/uit-datapunt nodig. |

Ondersteuning verschilt per model en firmware. Dit is een testversie. Een rechtstreekse My Chacon/DiO-koppeling is niet inbegrepen.

## Camera’s, deurbel en verwarming

Voor een vrije wifi-thermostaat kun je op Windows de [rechtstreekse HomeKit-koppeling](#thermostaat-via-homekit) proberen. Voor de volgende koppelingen gebruik je een eigen, werkende [Home Assistant](https://www.home-assistant.io/getting-started/) nodig. Voeg daar eerst de apparaten van je merk toe. De P1-meter en de rechtstreekse apparaatkoppelingen hierboven blijven ook zonder Home Assistant werken.

1. Open je profiel in Home Assistant. Maak bij **Beveiliging → Langdurige toegangstokens** een token voor dit toestel. Gebruik bij voorkeur een aparte gebruiker zonder beheerrechten. [Uitleg over toegangstokens](https://developers.home-assistant.io/docs/auth_api/#long-lived-access-token).
2. Open **Koppelingen** in Mijn Huis 3D. Vul het adres van je eigen Home Assistant in, zonder dashboardpad. Controleer het adres voordat je het token invoert. Gebruik bij voorkeur HTTPS met een geldig certificaat.
3. Bij een privé-IPv4-adres op je vertrouwde thuisnetwerk kun je ook HTTP met poort 8123 bevestigen. Het token, de opdrachten en de beelden reizen dan onversleuteld. Bij opnieuw openen of terugkeren moet je het thuisnetwerk opnieuw bevestigen.
4. Kies **Verbinden → Apparaten kiezen**, vink je apparaten aan en klik op **Keuze opslaan**. Via **Apparaten kiezen** kun je deze lijst later wijzigen. Je kunt meerdere camera’s en thermostaten toevoegen.

| Functie | Wat verschijnt in Mijn Huis 3D? |
| --- | --- |
| Camera | Kies **Bekijk beeld** om de videostream te starten. **Dempen** schakelt de audio van de camera uit. Met **Geluid aan** kun je geluid hervatten als de browser het blokkeert. |
| Deurbel | Kies bij voorkeur de gebeurtenis van de drukknop (`event`), of een binaire sensor die bij aanbellen aan gaat. Kies ook **Beeld bij aanbellen**. Alle geselecteerde belsignalen gebruiken deze camera. Kies **Beltoon testen en activeren** om een beltoon toe te staan. |
| Verwarming | Bekijk de gemeten en ingestelde temperatuur. Bij een geschikte thermostaat kun je de doeltemperatuur aanpassen en **Verwarmen** of **Uit** kiezen. Ondersteuning hangt af van de standen en temperatuurlimieten in Home Assistant. |
| Lamp of schakelaar | Kies **Aan** of **Uit**. De app vraagt de stand opnieuw op bij Home Assistant. |

### Livebeeld en geluid op Android, Windows en Mac

De speler vraagt de stream op via je eigen Home Assistant. Controleer eerst of je daar livebeeld en geluid hebt. Je camera moet een HLS-stream via de [Stream-integratie van Home Assistant](https://www.home-assistant.io/integrations/stream/) kunnen leveren. Gebruik bij voorkeur **H.264-video met AAC-audio**. Het beeld kan enkele seconden achterlopen. De app kan geluid van de camera afspelen. Terugspreken wordt niet ondersteund.

- **Je ziet alleen een foto.** De videostream ontbreekt, is onderbroken of kan niet worden afgespeeld. In het gewone dashboard zie je dan waar mogelijk regelmatig vernieuwde foto’s met een tijdstip. Kies **Live opnieuw proberen**.
- **Je hoort de bel maar geen stem.** De beltoon is een apart geluid. Controleer het mediavolume, de knop **Geluid aan** en of de camera een ondersteund audiospoor doorgeeft. Home Assistant ondersteunt bijvoorbeeld geen G.711-audio in deze stream.
- **Je gebruikt de pc.** Laat het dashboard zichtbaar voor de belmelding en test de beltoon. Een kort sensorsignaal kan tussen controles vallen. Deze functie wekt geen slapende pc.

### Scherm wekken bij aanbellen op Android

1. Open **Koppelingen → Apparaten kiezen**. Selecteer de gebeurtenis of binaire sensor van de **drukknop**. Kies bij **Beeld bij aanbellen** de camera van je deurbel. Sla de keuze op.
2. Test **Bekijk beeld** met geluid. Ga daarna in **Koppelingen** naar **Deurbel → Scherm wekken bij aanbellen**. Kies voor de achtergrondbewaking één belknop.
3. Sta meldingen toe. Kies zo nodig **Volledig scherm toestaan** en bevestig dit in de Android-instellingen. Controleer na terugkeer de status. Gebruik je HTTP, bevestig dan eerst dat je op je eigen thuisnetwerk bent.
4. Vink de toestemming voor de vergrendelde tablet aan en tik op **Bewaking starten**. Iedereen in de buurt van de tablet kan dan bij aanbellen het gekozen camerabeeld zien en het geluid horen. Het afzonderlijke belscherm geeft geen toegang tot de woningbediening.
5. Wacht tot de bel verbonden is. Tik op **Testbel over 8 seconden** en zet het scherm uit. Deze test controleert de melding en de weergave van de camera. Test vervolgens ook de echte drukknop met iemand die bij de bel spreekt.

Android bepaalt of de melding op volledig scherm verschijnt. Bij een ontgrendeld toestel of beperkte rechten kan een meldingsbalk verschijnen. Tik daarop om de camera te openen. Zie [Android over meldingen op volledig scherm](https://developer.android.com/about/versions/14/behavior-changes-14#secure-fsi). De app omzeilt je schermslot niet.

Zolang bewaking aanstaat zie je een vaste melding. De tablet houdt verbinding met Home Assistant. Gebruik bij voorkeur een lader. Controleer de bewaking na een herstart, als Android de app stopt of nadat je van netwerk wisselt. Bij een lokale HTTP-verbinding stopt de bewaking als de oorspronkelijke wifi wegvalt. Start de bewaking dan zelf opnieuw op je vertrouwde netwerk. Kies **Bewaking stoppen** om de verbinding voor belmeldingen te beëindigen.

## Google Home via Home Assistant

1. Voeg in Home Assistant de [Google Assistant SDK](https://www.home-assistant.io/integrations/google_assistant_sdk/) toe en koppel je eigen Google-account volgens de instructies van Home Assistant.
2. Kies in Mijn Huis 3D **Koppelingen → Vernieuwen**. Bij **Google Home** vul je de exacte, unieke naam van een lamp of stekker in. Kies de opdrachttaal van je SDK en tik op **Toevoegen**.
3. Tik op **Aan** of **Uit**. Google kiest het apparaat op naam. Controleer de werkelijke stand in Google Home. Gebruik waar mogelijk de directe koppeling van de lamp of stekker in Home Assistant voor een teruggelezen stand.

De app importeert geen volledig Google Home-account. Voor de Google-functie gebruikt de SDK je Google-account in Home Assistant. Camera’s en thermostaten moeten als apparaat in Home Assistant beschikbaar zijn.

## Je gegevens

Wanneer je een radiozender afspeelt of een externe speler opent, maakt je apparaat contact met de aanbieder. Die ziet het IP-adres van de verbinding. Op ondersteunde toestellen kan de spraakherkenning van je browser of systeem een externe dienst gebruiken. Je kunt ook typen.

De woning, foto, agenda en metingen blijven op je eigen toestel. Voor de optionele weersverwachting worden de ingevoerde coördinaten naar Open-Meteo gestuurd. Bij inspreken kan Android of je browser een online spraakdienst gebruiken.

Op Android, Windows en Mac wordt het Home Assistant-token versleuteld bewaard op dit toestel. Het geeft de rechten van de Home Assistant-gebruiker. De selectie in het dashboard bepaalt alleen wat getoond wordt. Maak per toestel een eigen token. Bij **Koppelingen → Verbinding → Loskoppelen** verwijder je de koppeling. Trek het token daarna in via je profiel in Home Assistant.

Bij controle op updates vraagt de app openbare versiegegevens op bij GitHub. GitHub ziet het IP-adres van de verbinding. De app stuurt je apparatenlijst, beelden en token niet mee.

Deel deze downloadpagina als iemand anders ook wil beginnen. Houd je eigen profielmap, apparaatsleutels en exports privé.

## Meegeleverde software

De Windows- en Mac-versies gebruiken ook [Eclipse Paho MQTT voor Python](https://github.com/eclipse-paho/paho.mqtt.python) voor de lokale MQTT-verbinding. De bijbehorende licentie is meegeleverd.

Voor MQTT op Windows en Mac gebruikt de app [Eclipse Paho MQTT Python](https://github.com/eclipse-paho/paho.mqtt.python).

De speler gebruikt [hls.js 1.7.5](https://github.com/video-dev/hls.js). De Android-app bevat ook [Java-WebSocket](https://github.com/TooTallNate/Java-WebSocket) en [SLF4J](https://www.slf4j.org/). De bijbehorende licenties zijn in de APK opgenomen.

De Windows-zip bevat licenties van de gebruikte bibliotheken in de map `Licenties`. De Windows-app gebruikt python-zeroconf voor lokale apparaatdetectie. Deze bibliotheek is vervangbaar. Zie `Licenties/zeroconf/LEESMIJ.txt` voor de instructies.

Bij de Mac-download staan licenties in de map `Licenties` en in de app bij de bijbehorende bibliotheken. De meegeleverde handleiding wijst de mappen aan.

<details>
<summary>Downloads controleren met SHA-256</summary>

| Bestand | SHA-256 |
| --- | --- |
| Windows-installer | `5decd73888f24d4e55c4e6712276c40381337c06a4daa2ff819a6cecd493d971` |
| APK | `2f48525536c64e65ea9489808b8bf5ce0834eec67a53f3902925d033d2e82546` |
| Windows-zip | `536268c81f8002459fc0b5067f5cb28da5f77c4b897b3de4edc1d47e0080b373` |
| Mac-zip | `46c5079530fbc1c7fc7ccbfd9e636df68df467c9f22653563c7895dba7a95270` |

Op de Mac kun je in de downloadmap de waarde controleren met `shasum -a 256 MijnHuis3D-Eigen-Woning-5.6.12-macOS-universal.zip`.

In PowerShell kun je in de downloadmap de waarden opvragen met `Get-FileHash .\MijnHuis3D-Eigen-Woning-5.6.12*`. Vergelijk de waarde voor jouw bestand met de tabel.

</details>
