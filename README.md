# Mijn Huis 3D · Eigen Woning

Bekijk je stroomverbruik in een 3D-huis, bedien lampen en stopcontacten en houd je afspraken bij. Via je eigen Home Assistant kun je ook camera’s, een deurbel en verwarming toevoegen en opdrachten naar Google Home sturen. Je begint met een lege woning. Een P1-meter is optioneel.

## Download versie 0.3

| Toestel | Installatiebestand | Vereisten |
| --- | --- | --- |
| Android-telefoon of tablet | **[Download de APK](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/download/v0.3/MijnHuis3D-Eigen-Woning-0.3.apk)** | Android 8 of hoger met een actuele Android System WebView |
| Windows-pc | **[Download de Windows-zip](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/download/v0.3/MijnHuis3D-Eigen-Woning-0.3-Windows-x64.zip)** | Windows x64 met een moderne browser |

Kies het bestand voor je toestel. De APK werkt zelfstandig, ook als je pc uitstaat. De Windows-app werkt op de pc zelf. Als je beide gebruikt, stel je je woning op elk toestel apart in. De twee apps synchroniseren onderling geen gegevens.

Bij [Releases](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v0.3) vind je dezelfde downloads. De automatisch gemaakte bestanden **Source code** van GitHub bevatten alleen de handleiding.

## Bijwerken vanaf een eerdere versie

- **Android** · Open de nieuwe APK op hetzelfde toestel en kies **Bijwerken**. Laat de bestaande app staan.
- **Windows** · Sluit het programma, pak de nieuwe zip in een aparte map uit en open **MijnHuis.exe**. Gebruik dezelfde Windows-gebruiker en browser. Neem de oude programmamap niet over.

Vanaf versie 0.3 kun je via **Updates → Nu controleren** de laatste publicatie opvragen. Wil je automatisch een melding? Vink **Dagelijks controleren** aan. De app kijkt bij het openen en tijdens gebruik of de vorige controle minstens 24 uur geleden was. Een nieuw versienummer verschijnt bovenaan. Tik erop om de download te openen. Je beslist zelf of je de update installeert.

Ook zonder geopende app kun je via GitHub een seintje krijgen. Kies bovenaan deze pagina **Watch → Custom → Releases** en sla je keuze op. Hiervoor heb je een GitHub-account nodig. [Meldingen instellen op GitHub](https://docs.github.com/en/subscriptions-and-notifications/get-started/configuring-notifications).

## Eerste keer openen

**Android** · Open de gedownloade APK op je telefoon of tablet en volg de installatie op het scherm. Start **Mijn Huis 3D Eigen Woning**. Voor deze versie heb je geen koppelcode nodig.

**Windows** · Kies **Alles uitpakken** en open **MijnHuis3D → MijnHuis.exe**. Laat de mappen `_internal` en `Licenties` bij het programma staan. Het dashboard opent in de browser. Houd het programmavenster open om metingen te verzamelen. Via **Dashboard openen** kom je terug als je de browser sluit. De Windows-app is niet digitaal ondertekend.

1. Geef je woning een naam. Je kunt de andere velden leeg laten.
2. Kies **Mijn huis openen**. Kies een eigen foto via **Huisfoto** op Android of **Mijn woning** op Windows.
3. Voeg later een meter of een Hue Bridge toe via **Mijn huis instellen**.

## Je HomeWizard P1-meter koppelen

1. Verbind je toestel en de HomeWizard Wi-Fi P1-meter met hetzelfde thuisnetwerk.
2. Open de HomeWizard Energy-app en schakel bij **Instellingen → Meters → je P1-meter** de lokale API in. Zie ook de [uitleg van HomeWizard](https://api-documentation.homewizard.com/docs/getting-started/).
3. Kies in Mijn Huis 3D **Mijn huis instellen → Zoek meter**. Selecteer de juiste meter. Verschijnt hij niet, vul dan zijn lokale IPv4-adres in zonder `http://` of poortnummer.
4. Tik op **Test meter**, controleer het vermogen en sla je instellingen op.

Deze versie gebruikt de lokale HomeWizard-API v1. Een USB-kabel, v2-token of P1-meter van een ander merk wordt niet ondersteund.

**Metingen lezen** · Positief vermogen is afname van het net. Negatief vermogen is teruglevering. De grafiek toont de laatste 24 uur met gemiddelden per minuut. Je kunt de metingen ook als CSV bewaren. Gas, water en fasen verschijnen als de meter die gegevens levert.

De app vraagt ongeveer elke vijf seconden een meting op. Laat op Android het dashboard zichtbaar om te blijven meten. Gemiste metingen worden niet aangevuld. De geschiedenis hoort bij het lokale adres van de meter. Exporteer je gegevens voor je van adres wisselt.

## Lampen en stopcontacten toevoegen

Open **Apparaten** op Android of **Apparaten & verlichting** op Windows.

| Systeem | Zo koppel je het |
| --- | --- |
| Philips Hue | Vul bij **Mijn huis instellen** het adres van je Hue Bridge in. Druk op de ronde knop van de bridge en kies binnen 30 seconden **Hue koppelen**. |
| Shelly Gen2 of nieuwer | Vul de naam, het lokale IPv4-adres, het type en het kanaal in. Het eerste kanaal is 0. De app ondersteunt lokale RPC zonder aanmelding. |
| Tuya of Smart Life · alleen Windows | Voor ondersteunde lokale schakelaars heb je het apparaat-ID, de lokale sleutel, het IP-adres, de protocolversie en het aan/uit-datapunt nodig. |

Ondersteuning verschilt per model en firmware. Dit is een testversie. Een rechtstreekse My Chacon/DiO-koppeling is niet inbegrepen.

## Camera’s, deurbel en verwarming

Hiervoor heb je een eigen, werkende [Home Assistant](https://www.home-assistant.io/getting-started/) nodig. Voeg daar eerst de apparaten van je merk toe. De P1-meter en de rechtstreekse apparaatkoppelingen hierboven blijven ook zonder Home Assistant werken.

1. Open je profiel in Home Assistant. Maak bij **Beveiliging → Langdurige toegangstokens** een token voor dit toestel. Gebruik bij voorkeur een aparte gebruiker zonder beheerrechten. [Uitleg over toegangstokens](https://developers.home-assistant.io/docs/auth_api/#long-lived-access-token).
2. Open **Koppelingen** in Mijn Huis 3D. Vul het adres van je eigen Home Assistant in, zonder dashboardpad. Controleer het adres voordat je het token invoert. Gebruik bij voorkeur HTTPS met een geldig certificaat.
3. Bij een privé-IPv4-adres op je vertrouwde thuisnetwerk kun je ook HTTP met poort 8123 bevestigen. Het token, de opdrachten en de beelden reizen dan onversleuteld. Bij opnieuw openen of terugkeren moet je het thuisnetwerk opnieuw bevestigen.
4. Kies **Verbinden → Apparaten kiezen**, vink je apparaten aan en klik op **Keuze opslaan**. Via **Apparaten kiezen** kun je deze lijst later wijzigen. Je kunt meerdere camera’s en thermostaten toevoegen.

| Functie | Wat verschijnt in Mijn Huis 3D? |
| --- | --- |
| Camera | Kies **Bekijk beeld**. De app vraagt een nieuwe foto op vanaf het moment dat je kijkt. Het tempo hangt af van de camera en Home Assistant. Er is geen videostream of microfoongeluid. |
| Deurbel | Kies bij voorkeur de gebeurtenis van de drukknop (`event`), of een binaire sensor die bij aanbellen aan gaat. Kies ook **Beeld bij aanbellen**. Alle geselecteerde belsignalen gebruiken deze camera. Kies **Beltoon testen en activeren** om een beltoon toe te staan. |
| Verwarming | Bekijk de gemeten en ingestelde temperatuur. Bij een geschikte thermostaat kun je de doeltemperatuur aanpassen en **Verwarmen** of **Uit** kiezen. Ondersteuning hangt af van de standen en temperatuurlimieten in Home Assistant. |
| Lamp of schakelaar | Kies **Aan** of **Uit**. De app vraagt de stand opnieuw op bij Home Assistant. |

De belmelding werkt wanneer het dashboard zichtbaar is. Een uitgeschakeld scherm wordt niet gewekt. Korte signalen kunnen tussen twee controles vallen. Kies de belknop in plaats van bewegingsdetectie en test met een echte druk op de bel. De app bewaart de ontvangen camerafoto’s niet.

## Google Home via Home Assistant

1. Voeg in Home Assistant de [Google Assistant SDK](https://www.home-assistant.io/integrations/google_assistant_sdk/) toe en koppel je eigen Google-account volgens de instructies van Home Assistant.
2. Kies in Mijn Huis 3D **Koppelingen → Vernieuwen**. Bij **Google Home** vul je de exacte, unieke naam van een lamp of stekker in. Kies de opdrachttaal van je SDK en tik op **Toevoegen**.
3. Tik op **Aan** of **Uit**. Google kiest het apparaat op naam. Controleer de werkelijke stand in Google Home. Gebruik waar mogelijk de directe koppeling van de lamp of stekker in Home Assistant voor een teruggelezen stand.

De app importeert geen volledig Google Home-account. Voor de Google-functie gebruikt de SDK je Google-account in Home Assistant. Camera’s en thermostaten moeten als apparaat in Home Assistant beschikbaar zijn.

## Je gegevens

De woning, foto, agenda en metingen blijven op je eigen toestel. Voor de optionele weersverwachting worden de ingevoerde coördinaten naar Open-Meteo gestuurd. Bij inspreken kan Android of je browser een online spraakdienst gebruiken.

Het toegangstoken wordt versleuteld bewaard op dit toestel. Het geeft de rechten van de Home Assistant-gebruiker. De selectie in het dashboard bepaalt alleen wat getoond wordt. Maak per toestel een eigen token. Bij **Koppelingen → Verbinding → Loskoppelen** verwijder je de koppeling. Trek het token daarna in via je profiel in Home Assistant.

Bij controle op updates vraagt de app openbare versiegegevens op bij GitHub. GitHub ziet het IP-adres van de verbinding. De app stuurt je apparatenlijst, beelden en token niet mee.

Deel deze downloadpagina als iemand anders ook wil beginnen. Houd je eigen profielmap, apparaatsleutels en exports privé.

## Meegeleverde software

De Windows-zip bevat licenties van de gebruikte bibliotheken in de map `Licenties`. Voor het zoeken van een meter gebruikt de Windows-app python-zeroconf 0.148.0. Deze bibliotheek is vervangbaar. Zie `Licenties/zeroconf/LEESMIJ.txt` voor de instructies.

<details>
<summary>Downloads controleren met SHA-256</summary>

| Bestand | SHA-256 |
| --- | --- |
| APK | `c2344701a7ea280425a78024941f89c1b08db8dd1dba54fa7998e8dff49c3c59` |
| Windows-zip | `2b0fa78c86b61c6a64aa0890c443fbeebb430ede356e065bc521987ea8fbae60` |

In PowerShell kun je in de downloadmap de waarden opvragen met `Get-FileHash .\MijnHuis3D-Eigen-Woning-0.3*`. Vergelijk de waarde voor jouw bestand met de tabel.

</details>
