![PortalPC](https://raw.githubusercontent.com/portalpctechnieken-source/portalpctechnieken-source/main/beelden/portalpc.png)

# Mijn Huis 3D · Eigen Woning

**Eén plek voor je huis.** Zet je camera, verbruik, radio en boodschappen naast elkaar. Kies zelf wat je wilt zien via [Mijn tools](#je-eigen-beginscherm-in-drie-stappen). Via je eigen Home Assistant kun je ook camera’s, een deurbel en verwarming toevoegen en opdrachten naar Google Home sturen. Je begint met een lege woning. Google Home en een P1-meter zijn optioneel.

**Gebouwd door PortalPC** · Meer informatie via [info@portalpc.be](mailto:info@portalpc.be)

[Zonder Google beginnen](#toestellen-toevoegen-zonder-google) · [Server toevoegen](#je-eigen-server-of-nas-toevoegen) · [Wat is nieuw?](#wat-veranderde-er) · [Bijwerken](#bijwerken-vanaf-een-eerdere-versie) · [Fout melden](#fout-melden)

## Download versie 3.4

| Toestel | Download of webapp | Vereisten |
| --- | --- | --- |
| Android-telefoon of tablet | **[Download de APK](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/download/v3.4/MijnHuis3D-Eigen-Woning-3.4.apk)** | Android 8 of hoger met een actuele Android System WebView |
| **Windows 10 en 11 · installatie** | **[Download de Windows-installer](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/download/v3.4/MijnHuis3D-Eigen-Woning-3.4-Setup-x64.exe)** | Windows x64 · installatiewizard per gebruiker |
| Windows-pc · draagbare versie | **[Download de Windows-zip](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/download/v3.4/MijnHuis3D-Eigen-Woning-3.4-Windows-x64.zip)** | Windows x64 met een moderne browser |
| Mac · testversie | **[Download de Mac-zip](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/download/v3.4/MijnHuis3D-Eigen-Woning-3.4-macOS-universal.zip)** | macOS 14 of hoger · Apple Silicon en Intel |
| iPhone en iPad · webapp | **[Open in Safari](https://portalpctechnieken-source.github.io/mijn-huis-3d/)** | Recente Safari · [Zet op beginscherm](#iphone-en-ipad) |

Je begint op elk toestel met een eigen lege woning. De apps werken zelfstandig en synchroniseren onderling geen gegevens.

Bij [Releases](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v3.4) vind je dezelfde downloads. De automatisch gemaakte bestanden **Source code** van GitHub bevatten alleen de handleiding.

## Toestellen toevoegen zonder Google

Kies **Mijn tools → ＋ Toestel toevoegen**. Dit kan ook via **IP & domotica**. Je hebt hiervoor geen Google-account nodig. Sommige apparaten gebruiken wel een eigen bridge, app of account.

| Toestel | Android | Windows en Mac | iPhone en iPad |
| --- | --- | --- | --- |
| Philips Hue, Shelly Gen2+ en HomeWizard P1 | Rechtstreeks op je thuisnetwerk | Rechtstreeks op je thuisnetwerk | Via je eigen Home Assistant |
| Tuya / Smart Life | Via Home Assistant | Lokaal voor ondersteunde modellen of via Home Assistant | Via Home Assistant |
| Camera, deurbel en thermostaat | Via Home Assistant | Via Home Assistant | Via Home Assistant met HTTPS |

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

## Wat veranderde er?

- **[3.4](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v3.4)** brengt **Toestel toevoegen** naar Mijn tools. Je ziet meteen welke merken je lokaal kunt koppelen en wanneer je Home Assistant nodig hebt. Een al gekoppelde camera kun je kiezen zonder het adres opnieuw in te vullen. De app toont een opgeslagen Hue Bridge meteen, respecteert een gewiste statusbron en laat je opnieuw bewaren na een opslagfout.
- **[3.3](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v3.3)** voegt de lokale servers en NAS-apparaten toe. Je kunt meerdere adressen bewaren, wijzigen en verwijderen en per server een statusbron kiezen.
- **[3.2](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v3.2)** bracht IP & domotica, de radiominispeler en extra mogelijkheden voor camera’s, tv en audio.
- **[3.1](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v3.1)** introduceerde Mijn tools en snelkoppelingen naar je favorieten.

[Alle versies en wijzigingen bekijken](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases)

## Andere mogelijkheden

Tijdens het luisteren houdt de **minispeler** de zender in beeld. Je kunt je huis bedienen, pauzeren en de speler verplaatsen. Je hebt internet nodig. De tablet met Eigen Woning ontvangt de radiostream rechtstreeks. De studio opent in de speler van de omroep.

### Niko II en Qbus

- Voor **Niko Home Control II** activeer je de [Hobby API bij Niko](https://guide.niko.eu/nl/connhc2/lv/hobby-api). Gebruik bijvoorbeeld de [Home Assistant-integratie voor generatie II](https://github.com/joleys/niko-home-control-II). Vul je persoonlijke toegang uitsluitend in bij die integratie. Selecteer in Mijn tools → IP & domotica het type Niko Home Control II en koppel je apparaten aan de ingelezen bronnen. De knop voor generatie I werkt alleen bij een controller van generatie I.
- Voor een **Qbus CTD** gebruik je de [lokale Qbus MQTT-gateway](https://github.com/Qbus-iot/qbus-mqttgw) op een geschikte Linux-host, met een eigen MQTT-server. Koppel die server in Home Assistant via MQTT en voeg [Qbus](https://www.home-assistant.io/integrations/qbus/) toe. Kies daarna per lamp of schakelaar Qbus en de juiste bron. Het adres van de controller alleen volstaat hiervoor niet.

Kies **Mijn tools → IP & domotica → Domotica**, vul het adres van je eigen controller in en kies **Verbinden via IP**. Controleer het adres voordat je de installatie in Home Assistant bevestigt. Dit werkt voor Niko Home Control I op poort 8000 en voor IPBuilding met de al geïnstalleerde community-integratie op poort 30200. Home Assistant controleert je rechten en de controller. Kies daarna je apparaten bij Koppelingen. Met **Bewaren** bewaar je alleen een lokale vermelding.

In **Mijn tools** staan vier extra knoppen. De bestaande favorieten blijven op je toestel.

- **IP & domotica** bewaart een naam, een lokaal IPv4-adres en eventueel een poort. Kies bij een IP-camera het juiste protocol. Kopieer de host voor [ONVIF](https://www.home-assistant.io/integrations/onvif/) of de streambron voor [Generic Camera](https://www.home-assistant.io/integrations/generic/). Vul wachtwoorden alleen in bij Home Assistant. Controleer het beeld daar, kies de camera onder Camera’s en wijs de videobron toe via **Wijzigen**. Een opgeslagen adres is nog geen liveverbinding. De kijker probeert een onderbroken stream opnieuw te openen. Een bewust gestopte camera blijft dicht.
- Voor [Niko Home Control I](https://www.home-assistant.io/integrations/niko_home_control/) gebruik je de Home Assistant-integratie. Voor [Niko II](https://guide.niko.eu/nl/connhc2/lv/hobby-api) heb je een passende koppeling met de Hobby API nodig. [IPBuilding](https://github.com/markminnoye/HA-IPBuilding) werkt via een aparte community-integratie voor de IPBox. [Qbus](https://www.home-assistant.io/integrations/qbus/) gebruikt een MQTT-gateway. Kies zelf een beschikbare bron per apparaat. Deze hulpmiddelen installeren geen integraties op je controller.
- **Tv & audio** toont toegestane mediaspelers uit je Home Assistant. Gebruik daarvoor bijvoorbeeld Google Cast of de integratie van je tv-merk. Selecteer de speler bij Koppelingen. Afspelen en pauzeren hangen af van je apparaat. Voor **Muziek & Bluetooth** koppel je je speaker eerst in de systeeminstellingen. Spotify, SoundCloud en andere diensten openen in hun eigen speler. Abonnementen en aanmeldingen blijven bij de aanbieder.
- **Persoonsmelding** maakt een voorstel voor een Home Assistant-automatisering. Controleer en bewaar de YAML zelf in Home Assistant. Voor een gesproken waarschuwing heb je een ondersteunde luidspreker en spraakdienst nodig. Je hebt ook een persoonsdetector, gekoppelde telefoon en betrouwbare aanwezigheid per bewoner nodig. De regel blijft stil als een bron ontbreekt of de afwezigheid onzeker is. Geen automatische activering bij het installeren.


## Je eigen beginscherm in drie stappen

1. Open **Mijn tools**. Zoek een naam of kies **Woning**, **Energie**, **Dagelijks**, **Media** of **Techniek**.
2. Tik op **+** bij de tools die je vaak gebruikt. Met het vinkje haal je een snelkoppeling weer weg. De instellingen van het apparaat blijven bewaard.
3. Tik op de naam om een tool te openen. Je favorieten staan onder de hoofdknoppen. Veeg naar links om meer knoppen te zien.

![Voorbeeld van het dashboard met vier vastgezette tools](https://raw.githubusercontent.com/portalpctechnieken-source/portalpctechnieken-source/main/beelden/voorbeeld-31.png)

*Voorbeeld met fictieve metingen. Je eigen woning begint leeg.* [Bekijk de telefoonweergave](https://raw.githubusercontent.com/portalpctechnieken-source/portalpctechnieken-source/main/beelden/telefoon-31.png).

### Wat kun je toevoegen?

| In Mijn tools | Zo gebruik je het |
| --- | --- |
| Woning | Bekijk je camera’s, kies een deurbel of verbind een thermostaat. Voeg lampen en stekkers toe en stel voor een gekozen Home Assistant-lamp een schema in. |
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

- **iPhone en iPad** · Open de webapp met internetverbinding en geef de update even tijd. Sluit de webapp daarna volledig en open ze opnieuw. Onder **Meer** zie je **Fout melden**.
- **Android** · Open de nieuwe APK op hetzelfde toestel en kies **Bijwerken**. Laat de bestaande app staan.
- **Windows** · Sluit Mijn Huis 3D en open de nieuwe installer. Gebruik dezelfde Windows-gebruiker en browser om je gegevens te behouden. Gebruik je de zip, pak die dan volledig uit in een aparte map. Vanaf 3.0 opent **Controleren op updates** in het startvenster het updatescherm. Kies **Nu controleren** en open zelf de aangeboden download.
- **Mac** · Stop Mijn Huis 3D, pak de Mac-zip uit en vervang de app in de map Apps. Gebruik dezelfde Mac-gebruiker en hetzelfde browserprofiel.

Vanaf versie 0.3 kun je via **Updates → Nu controleren** de laatste publicatie opvragen. Wil je automatisch een melding? Vink **Dagelijks controleren** aan. De app kijkt bij het openen en tijdens gebruik of de vorige controle minstens 24 uur geleden was. Een nieuw versienummer verschijnt bovenaan. Tik erop om de download te openen. Je beslist zelf of je de update installeert.

Ook zonder geopende app kun je via GitHub een seintje krijgen. Kies bovenaan deze pagina **Watch → Custom → Releases** en sla je keuze op. Hiervoor heb je een GitHub-account nodig. [Meldingen instellen op GitHub](https://docs.github.com/en/subscriptions-and-notifications/get-started/configuring-notifications).

## Eerste keer openen

**Android** · Open de gedownloade APK op je telefoon of tablet en volg de installatie op het scherm. Start **Mijn Huis 3D Eigen Woning**. Voor deze versie heb je geen koppelcode nodig.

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

Voor een liveverbinding met deze apparaten heb je een eigen, werkende [Home Assistant](https://www.home-assistant.io/getting-started/) nodig. Voeg daar eerst de apparaten van je merk toe. De P1-meter en de rechtstreekse apparaatkoppelingen hierboven blijven ook zonder Home Assistant werken.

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

Het toegangstoken wordt versleuteld bewaard op dit toestel. Het geeft de rechten van de Home Assistant-gebruiker. De selectie in het dashboard bepaalt alleen wat getoond wordt. Maak per toestel een eigen token. Bij **Koppelingen → Verbinding → Loskoppelen** verwijder je de koppeling. Trek het token daarna in via je profiel in Home Assistant.

Bij controle op updates vraagt de app openbare versiegegevens op bij GitHub. GitHub ziet het IP-adres van de verbinding. De app stuurt je apparatenlijst, beelden en token niet mee.

Deel deze downloadpagina als iemand anders ook wil beginnen. Houd je eigen profielmap, apparaatsleutels en exports privé.

## Meegeleverde software

De speler gebruikt [hls.js 1.7.5](https://github.com/video-dev/hls.js). De Android-app bevat ook [Java-WebSocket](https://github.com/TooTallNate/Java-WebSocket) en [SLF4J](https://www.slf4j.org/). De bijbehorende licenties zijn in de APK opgenomen.

De Windows-zip bevat licenties van de gebruikte bibliotheken in de map `Licenties`. Voor het zoeken van een meter gebruikt de Windows-app python-zeroconf 0.148.0. Deze bibliotheek is vervangbaar. Zie `Licenties/zeroconf/LEESMIJ.txt` voor de instructies.

Bij de Mac-download staan licenties in de map `Licenties` en in de app bij de bijbehorende bibliotheken. De meegeleverde handleiding wijst de mappen aan.

<details>
<summary>Downloads controleren met SHA-256</summary>

| Bestand | SHA-256 |
| --- | --- |
| Windows-installer | `883bb08b3ff5690bbedb9f00e9e0e6cae0eb64e5610a604d62753403948565df` |
| APK | `ad24138b61f67668c34e0fce9478b4c3617847f03e9e518532db2d31ef8091ea` |
| Windows-zip | `dd766aac482fe3cbf1ad685e199d281b7cbf5e8bf184bd2fc327197442bcb735` |
| Mac-zip | `ce699336895a36865ad3467bbb8a6122438dcd3685ad81f87c45fb592b220f2d` |

Op de Mac kun je in de downloadmap de waarde controleren met `shasum -a 256 MijnHuis3D-Eigen-Woning-3.4-macOS-universal.zip`.

In PowerShell kun je in de downloadmap de waarden opvragen met `Get-FileHash .\MijnHuis3D-Eigen-Woning-3.4*`. Vergelijk de waarde voor jouw bestand met de tabel.

</details>
