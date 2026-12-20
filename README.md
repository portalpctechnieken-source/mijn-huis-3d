# Mijn Huis 3D · Eigen Woning

Bekijk je stroomverbruik in een 3D-huis, bedien lampen en stopcontacten en houd je afspraken bij. Je begint met een lege woning. Een P1-meter is optioneel.

## Download versie 0.2

| Toestel | Installatiebestand | Vereisten |
| --- | --- | --- |
| Android-telefoon of tablet | **[Download de APK](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/download/v0.2/MijnHuis3D-Eigen-Woning-0.2.apk)** | Android 8 of hoger met een actuele Android System WebView |
| Windows-pc | **[Download de Windows-zip](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/download/v0.2/MijnHuis3D-Eigen-Woning-0.2-Windows-x64.zip)** | Windows x64 met een moderne browser |

Kies het bestand voor je toestel. De APK werkt zelfstandig, ook als je pc uitstaat. De Windows-app werkt op de pc zelf. Als je beide gebruikt, stel je je woning op elk toestel apart in. De twee apps synchroniseren onderling geen gegevens.

Bij [Releases](https://github.com/portalpctechnieken-source/mijn-huis-3d/releases/tag/v0.2) vind je dezelfde downloads. De automatisch gemaakte bestanden **Source code** van GitHub bevatten alleen de handleiding.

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

Ondersteuning verschilt per model en firmware. Dit is een testversie. Google Home, My Chacon/DiO, camera’s, deurbel en verwarming zijn geen onderdeel van deze openbare editie.

## Je gegevens

De woning, foto, agenda en metingen blijven op je eigen toestel. Voor de optionele weersverwachting worden de ingevoerde coördinaten naar Open-Meteo gestuurd. Bij inspreken kan Android of je browser een online spraakdienst gebruiken.

Deel deze downloadpagina als iemand anders ook wil beginnen. Houd je eigen profielmap, apparaatsleutels en exports privé.

## Meegeleverde software

De Windows-zip bevat licenties van de gebruikte bibliotheken in de map `Licenties`. Voor het zoeken van een meter gebruikt de Windows-app python-zeroconf 0.148.0. Deze bibliotheek is vervangbaar. Zie `Licenties/zeroconf/LEESMIJ.txt` voor de instructies.

<details>
<summary>Downloads controleren met SHA-256</summary>

| Bestand | SHA-256 |
| --- | --- |
| APK | `bdb95258ae5e946e9725a45bfdc7519b34d830aa5771c2d540cbcd5fda3df6bc` |
| Windows-zip | `365a0e6af547ebd6ef1ef400e8385e3497c75270902b44eadc92927bab756f34` |

In PowerShell kun je in de downloadmap de waarden opvragen met `Get-FileHash .\MijnHuis3D-Eigen-Woning-0.2*`. Vergelijk de waarde voor jouw bestand met de tabel.

</details>
