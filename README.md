# Frituur Fritstop

Voorstel voor een website, gemaakt door Samuel. Nog geen officiële site: bovenaan staat een demobalk en zoekmachines worden geweigerd (`noindex`).

**Probleem:** De zaak plaatst geregeld het bericht dat alles uitverkocht is en waarschuwt dat de openingsuren online niet kloppen. Klanten rijden voor niets.

**Oplossing:** Eén tik achter de toog zet de site op open, bijna op, uitverkocht of verlof. Klanten zien het voor ze vertrekken en kunnen hun portie vastleggen met een sms.

## Feiten en bronnen
| Feit | Bron |
|---|---|
| Adres Brusselsesteenweg 753, gsm 0475 31 89 21 | Google Maps en gidsen |
| Fritstop BV, BE 0831.269.907, actief sinds 2010 | Companyweb |
| Berichten over uitverkocht en verlof | Eigen Facebookberichten, overgenomen op foodyas.com, februari tot april 2026 |
| Dagverse frieten, snacks, belegde broodjes, koffie en ijsjes, 30 zitplaatsen | vindeenfrituur.be |
| Fritstopburger | Tips op Foursquare |
| Dinsdagavond 17:30 tot 21:15 | Google Maps, december 2026 |
| Zondag gesloten | Alle bronnen |
| Kleuren, letters en bloemen | Het doek en de belettering boven de frietketel, foto op Google Maps |

## Nog na te vragen bij de zaak
- De juiste openingsuren per dag, ook 's middags en op maandag.
- Of klanten een portie mogen vastleggen en tot wanneer.
- De echte kaart met prijzen. Op de site staat alleen wat in bronnen of op de foto te zien is.
- Of sms goed werkt.
- Of er studenten nodig zijn.
- Hoe de stand wordt bewaard zodat iedereen hem ziet: in de demo blijft hij alleen op het eigen toestel. Daarvoor is een kleine online opslag nodig.
- Toestemming voor de foto van de toog, of een eigen foto.

## Hoe het werkt
Gewone HTML, CSS en JavaScript, geen bouwstap. Openen kan met `index.html`, online zetten kan met GitHub Pages (branch `main`, map `/`).

- `js/zaak.js`: gegevens van de zaak (openingsuren, telefoon). Hier pas je de uren aan.
- `js/site.js`: de functies van deze site. `js/basis.js`: menu, live openingsuren, berichtvenster. `js/laad.js`: laadscherm.
- `css/site.css`: de stijl van de zaak. `css/basis.css`: gedeelde bouwstenen.
- Testen op een ander moment: zet `?nu=5-10:30` achter het adres (0 is maandag, dan het uur).

Zodra de zaak akkoord is: demobalk weg, `noindex` weg, foto's van de zaak erin en de knoppen laten versturen in plaats van het voorbeeld tonen.
