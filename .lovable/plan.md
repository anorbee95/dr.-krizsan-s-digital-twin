# Hosszabb kivonat engedélyezése a szakcikkeknél

## Probléma

A szakcikk szerkesztőben a „Rövid összefoglaló" mező jelenleg legfeljebb 500 karaktert fogad el. Ennél hosszabb szöveg mentésekor a szerver visszautasítja a beküldést a „String must contain at most 500 character(s)" hibával.

## Megoldás

- A kivonat hosszkorlátját 500-ról 2000 karakterre emelem a szerveroldali ellenőrzésben (`src/lib/admin.functions.ts`, `postSchema.excerpt`).
- Az adatbázis oldalon nincs teendő: a mező korlátlan szöveges típusú, a korlát csak a programban létezik.

## Eredmény

A mentés ezután hosszabb (akár 2000 karakteres) összefoglalóval is működni fog; a többi mező viselkedése változatlan marad.
