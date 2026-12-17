# AI-alapú hiteligénylési asszisztens

Pályázati projekt egy chatből vezérelt, élőben követhető böngészős asszisztenshez.

- [Architektúra](docs/architecture.md)
- [Tízhetes implementációs terv](docs/implementation-plan.md)
- [Agent-szabályok](AGENTS.md)
- [Klienskomponensek](apps/client/COMPONENTS.md)

## Helyi fejlesztés

A futtatáshoz Node.js 22, pnpm 11.13.1 és Docker Compose kell. Az alábbi parancsok a helyi PostgreSQL és Redis konténereket használják.

```sh
pnpm install --frozen-lockfile
docker compose up -d --wait
set -a
. ./.env.example
set +a
pnpm --filter @pw-agent/api migrate:up
pnpm build
```

A LoopBack API-t és a Vite klienst külön terminálból indítsd. Az API terminálban legyen beállítva a fenti két környezeti változó.

```sh
pnpm --filter @pw-agent/api start
pnpm --filter @pw-agent/client dev
pnpm --filter @pw-agent/browser-worker start
```

A kliens a Vite által kiírt címen, az API alapból a 3100-as, a worker a 3200-as helyi porton fut. A worker induló HTTP-végpontja a `/health`.

## Ellenőrzés

Ugyanazokat a helyi konténereket és környezeti változókat használd. Az acceptance futtatás előtt szabadítsd fel a 3100-as és a 4173-as portot, a Playwright a teszthez saját szervereket indít.

```sh
pnpm exec playwright install --only-shell chromium
pnpm typecheck
pnpm build
pnpm test:unit
pnpm test:migrations
pnpm test:integration
pnpm test:acceptance
```

A migration teszt ideiglenes adatbázist hoz létre, amelyhez az adatbázis-felhasználónak helyi vagy CI környezetben `CREATEDB` jogosultság kell. A GitHub Actions külön PostgreSQL- és Redis-konténert indít.

Meglévő Google Chrome-mal a böngészős tesztek `PLAYWRIGHT_CHANNEL=chrome` beállítással is futtathatók.
