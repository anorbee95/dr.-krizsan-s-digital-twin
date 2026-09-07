# drkrizsan.com másolata Reactben – terv

Cél: a jelenlegi ügyvédi weboldal magyar nyelvű változatának hű újraépítése, működő kapcsolatfelvételi űrlappal, valamint egy jelszóval védett admin felülettel, ahol a beérkezett megkeresések összesítve láthatók és a szakcikkek is létrehozhatók.

## Oldalak

- **Kezdőoldal** – fejléc menüvel, nagy nyitóblokk ("Elhivatottság, szakértelem, eredmény… az Ön jogi partnere a biztos döntésekhez", "Konzultálni szeretnék!" gomb), köszöntő szöveg és bemutatkozás, a 9 szakterület kártyás felsorolása a paragrafusjeles listákkal, legfrissebb szakcikkek, kapcsolatfelvételi űrlap, lábléc a kamarai tájékoztatóval és elérhetőségekkel.
- **Rólam** – bemutatkozó oldal.
- **Szakterületeim** – a szakterületek részletes oldala.
- **Szakcikkek** – cikklista és cikkoldalak. (Az élő oldalon jelenleg egyetlen megjelent cikk sincs, ezért ez üresen indul, és Ön az adminban tölti fel; ha van kéziratban lévő cikk, elküldheti és felviszem.)
- **Kapcsolat** – űrlap + elérhetőségek.
- **Adatkezelési szabályzat** – a jelenlegi szöveggel.
- Minden oldalon a jelenlegi címek, leírások, telefon-/email-/cím adatok és a lebegő WhatsApp gomb.

A képek helyére ideiglenes, hasonló arányú helyőrzők kerülnek, amelyeket Ön később lecserél a sajátjaira. A német és angol változat most nem készül el, a szerkezet viszont később bővíthető.

## Űrlap és email

- Az űrlap mezői: Név, Email cím, Telefonszám, Jogi kérdés összefoglalása, valamint a "Honnan hallhatott rólam?" választó – mind kötelező mezők ellenőrzéssel.
- Beküldéskor a megkeresés elmentődik, értesítő email megy az office@drkrizsan.com címre, az érdeklődő pedig automatikus visszaigazolót kap.
- Az emailküldéshez saját domain szükséges; a beállítást egy gombnyomásos varázslóval indítjuk, és a levelek a drkrizsan.com nevében mennek majd. A mentés és az admin összesítő ettől függetlenül azonnal működik.

## Admin felület

- Külön belépéssel elérhető, csak az Ön fiókjával.
- **Megkeresések**: az összes beérkezett üzenet listája (időrend, név, email, telefon, forrás, üzenet), keresés és állapotjelölés (új / feldolgozott), részletes nézet.
- **Szakcikkek**: cikk létrehozása, szerkesztése, törlése – cím, URL-barát azonosító, rövid összefoglaló, borítókép, tartalom (formázható szerkesztő), vázlat/megjelent állapot és publikálási dátum. A megjelent cikkek azonnal láthatók a nyilvános Szakcikkek oldalon.

## Technikai részletek

- TanStack Start + React + Tailwind, a jelenlegi tipográfia és színvilág (fehér/sötétkék, szürke kiemelések) alapján felépített design tokenekkel.
- Lovable Cloud bekapcsolása: `contact_submissions` és `blog_posts` táblák, RLS-szel – nyilvános beszúrás az űrlaphoz, nyilvános olvasás csak a megjelent cikkekre, minden más csak admin szerepkörrel; a szerepkör külön `user_roles` táblában.
- Az űrlap beküldése és az emailek küldése szerveroldali függvényben történik, beküldési korlátozással a visszaélések ellen; a bemenet zod-dal validálva.
- SEO: oldalanként saját cím/leírás/OG mezők a jelenlegi szövegek alapján, egyedi H1, sitemap-barát útvonalak (/bemutatkozas, /szakteruletek, /szakcikkek, /kapcsolat, /adatkezelesi-szabalyzat).
