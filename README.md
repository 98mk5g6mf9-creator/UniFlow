# UniFlow

UniFlow e una web-app per studenti con onboarding guidato, calendario studio e community. MVP basato su Next.js App Router, TypeScript e Tailwind CSS, con UI ancora mock ma ricerca universita/corsi alimentata da SQLite locale.

## Funzionalita

- Onboarding con scelta universita e corso
- Calendario studio (core) con blocchi di focus
- Community: chat globale + chat per universita/corso
- Profilo personale e impostazioni rapide

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4

## Setup

```bash
npm install
npm run dev
```

Apri http://localhost:3000

## Scripts utili

- `npm run dev` avvia il server di sviluppo
- `npm run build` build di produzione
- `npm run start` avvia la build
- `npm run lint` esegue ESLint
- `npm run lint:fix` applica fix automatici
- `npm run typecheck` controllo TypeScript
- `npm run data:seed` importa atenei e corsi dal file locale `data/raw/Corsi_universitari_italiani_latest_official_MUR_2024.xlsx`

## Struttura

- `app/` pagine e layout (App Router)
- `components/` componenti riusabili
- `lib/` dati mock e utilita

## Note

I dati mock principali vivono in `lib/mock-data.ts`.

La ricerca di universita e corsi usa `data/db/mur.sqlite` tramite le route API.
Per popolare il database usa `data/raw/Corsi_universitari_italiani_latest_official_MUR_2024.xlsx`,
poi esegui `npm run data:seed`.
