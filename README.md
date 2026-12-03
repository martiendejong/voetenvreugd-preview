# Voetenvreugd preview (concept)

Open: `F:\projects\voetenvreugd-preview\index.html` (statisch, geen build). Niet gepusht, niet gedeployed.

## Ontwerprichting
- Warm en vrolijk, niet klinisch: bladgroen van de praktijkjas, appelgroen accent op donker, koraal (uit het logo) als enige actiekleur. 5 kleuren, 2 fonts (Fraunces + Figtree), 1 radius.
- Signatuur: het "teentjes"-motief (vijf dots, groot naar klein) en de scroll-gedreven bezoekverhaal-sectie (ontvangst, behandeling, verzorging) met crossfade van eigen foto's.
- Full-bleed beeld met parallax: hero (eigen praktijkfoto), luxe pedicure, Dadi'Oil, afsluitende CTA.

## Beelden
Eigen foto's (van de huidige site): hero-praktijk, behandeltafel, close-handschoen, behandeling-logo, pedicure-aan-het-werk (niet gebruikt in layout, wel beschikbaar), orthese-hallux, orthese-teen, orthese-handen/nagels (beschikbaar), diploma-duo, diploma, producten (curame, lotion, lipbalm), logo.
Stock (Pexels, via de huidige site): voetenbad, massage-bad, scrub, massage, frangipani, bloemen-schaal, creme-flatlay. In de pagina gebruikt: voetenbad, massage-bad, creme-flatlay (gelabeld "Sfeerbeeld").
Originelen staan buiten de repo (F:\temp\claude\vv_raw); img/ bevat geoptimaliseerde webp.

## Open beslissingen
1. Openingstijden/praktijkdagen (placeholder "nog te bevestigen", gemarkeerd).
2. Echte klantreviews met naam en toestemming; nu geparafraseerde anonieme ervaringen van de oude site.
3. Behandelduur ("Duur: tijd volgt" overal).
4. Welke bjootify-URL: gekozen is https://voetenvreugd.bjootify.com/ (alternatief: https://bjootify.com/salon/f7709641-1370-4714-803e-6edc577a28a1). Alle boekknoppen gebruiken een en dezelfde URL.
5. Huisstijl: kleuren/logo zijn afgeleid (CSS-woordmerk + teentjes); het oorspronkelijke logo staat in img/prod-logo.webp. Naam brancheverband ontbreekt. Productfoto's ontbreken voor 9 van 12 webshopproducten (placeholder).
6. Webshop is demo (geen backend); "Bestellen via WhatsApp" opent alleen een vooringevuld bericht bij klik.
7. Geen geo-coordinaten/openingstijden in JSON-LD (niet bekend).


## Update 2026-12-03: groen/goud/crème naar mockup
- Palet: bosgroen, warm goud (CTA, vervangt koraal), crème; Fraunces + Figtree. Kleurcorrectie van foto's via CSS-variabelen `--g-hero`, `--g-photo`, `--g-macro`, `--g-stock`, `--tone-hero` bovenin css/style.css.
- Beelden, AI-gegenereerd (illustratief sfeerbeeld, gelabeld "Sfeerbeeld" op de kaarten): beh-medisch, beh-likdoorn, beh-ingegroeid, beh-orthese, beh-preventie (gpt-image-2 via de OpenAI API, lokaal script), hoek-planten (bladeren op zwart, `mix-blend-mode:screen`). Originelen in F:	emp\claudev_raw2.
- Echte praktijkfoto's: hero-praktijk, praktijk-werk, behandeltafel, close-handschoen, orthese-*, diploma-duo, producten.
- Placeholders uit de mockup vervangen: "Gecertificeerd & ervaren" en "Meestal binnen 1 week" zijn weggelaten (trust: Master Orthesiologie volgens huidige site; kaartregel: "Praktijkdagen en tijden nog te bevestigen"); eyebrow "Medisch pedicure" werd "Pedicurepraktijk"; mockup-quote vervangen door de bestaande geparafraseerde review, gemarkeerd "echte review volgt".
- Nieuw: sectie "Over mij" (tekst alleen uit bestaande sitegegevens), dropdown Behandelingen.


## Update 2026-12-03: eigen logo en beelden in de vertrouwensband
- Logo: het EIGEN logo van de praktijk (multicolour voet, "VOET & VREUGD", "pedicure praktijk Rolde"), afkomstig van de huidige site (header.png, transparant, bijgesneden). Niet getekend of herkleurd. In header, footer, favicon/touch-icon en JSON-LD (`logo`) in `img/logo.png` / `img/logo-sm.png`; getoond op een crème badge (hangt in de header onder de balk, krimpt bij scrollen). Er is alleen een raster-bron (1799x1201), geen vector: het bestand logo.svg dat bij de download zat was een ander merk (ProVoet) en is NIET gebruikt. Vraag het vectorlogo op bij de praktijk.
- Vertrouwensband: 4 AI-gegenereerde beelden (gpt-image-2, lokaal script, 1024x1536, bijgesneden naar 4:5) in boogvorm: `trust-orthese`, `trust-aandacht`, `trust-preventie`, `trust-praktijk` (+ @2x). Illustratief, geen echt werk van de praktijk; het praktijkinterieur draagt het label "Sfeerbeeld" tot er een echte foto voor in de plaats komt. Kleurcorrectie via `--g-trust` in css/style.css. Originelen: F:	emp\claudev_raw3.
- Chatknop gebruikt de bestaande praktijkfoto-avatar (niet het logo).
