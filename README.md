# Minta Autószerviz – bemutató weboldal

Statikus, backend nélküli bemutató oldal autószerelő műhelyeknek (Next.js, Tailwind CSS). A műhely kitalált.
A `site-template` sablonból készült.

## Megnézés helyben

```
npm install
npm run dev
```

Ezután: http://localhost:3000

A kész, feltölthető oldalt az `npm run build` az `out/` mappába teszi. A buildhez internet kell, mert ekkor
tölti le a betűtípusokat (a látogató böngészője már nem fordul a Google-höz).

## Mit hol lehet átírni

| Fájl | Mi van benne |
|---|---|
| `content/site.ts` | Az oldal összes szövege és adata, a szekciók sorrendje és ki/be kapcsolása |
| `content/theme.ts` | Színek, betűtípusok, lekerekítés |
| `content/ui.ts` | Közös feliratok (gombok, a bemutató magyarázatai), ritkán kell módosítani |
| `public/` | Képek (WebP/AVIF, előre méretezve) |
| `docs/brief.md` | Az oldal briefje |

- **„Időpontfoglalás” gomb:** a `booking.url` címét nyitja meg. Amíg üres, a gomb elmagyarázza, hogy a foglaló
  még nem elérhető.
- **„Hívás” gomb:** a `contact.phone.number` számot hívja. Amíg üres, a gomb jelzi, hogy ez bemutató.
- **Szekció ki- és bekapcsolása:** `sections` lista, `enabled: true / false`. A menüpontja és a rá mutató
  linkek is eltűnnek. A sorrend a lista sorrendje; a lábléc mindig alul marad.
- **Hiányzó adat:** `[HELYKITÖLTŐ: mi hiányzik]`. Az oldalon kiemelve látszik.

## Élesítés előtt

1. Nincs az oldalon `[HELYKITÖLTŐ: ...]`.
2. A telefonszám és a foglalóoldal címe ki van töltve.
3. `sampleBanner.enabled: false`, és a `brand.subtitle`, a `seo` és a `footer` szövege már nem bemutatóról szól.
4. Az ügyfél jóváhagyta: `approvedByClient: true` (addig `noindex`, a Google nem listázza) és `url` kitöltve.
5. A kiszolgáló tömörítve (gzip vagy brotli) adja ki a fájlokat, különben mobilon lassabban tölt be.

## Ellenőrzés

`npm run lint`, `npx tsc --noEmit`, `npm run build`
