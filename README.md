# UniFlow

UniFlow e una web-app per studenti con onboarding guidato, calendario studio e community. MVP basato su Next.js App Router, TypeScript e Tailwind CSS, con dati mock (nessun database).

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
- `npm run data:seed` importa atenei e corsi dai file locali in `data/raw`

## Struttura

- `app/` pagine e layout (App Router)
- `components/` componenti riusabili
- `lib/` dati mock e utilita

## Note

I dati mock vivono in `lib/mock-data.ts`. Per popolare universita/corsi usa
`data/raw/atenei.xlsx` e uno o piu file `data/raw/corsi*.csv`, poi esegui
`npm run data:seed`.
