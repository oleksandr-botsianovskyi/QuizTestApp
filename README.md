# Quiz Test App

Monorepo with a Next.js frontend, NestJS backend, and PostgreSQL database.

## Develop locally

```sh
cp .env.example .env
pnpm install
pnpm db:up
pnpm dev
```

Open the frontend at [http://localhost:3000](http://localhost:3000) and the API
at [http://localhost:3001](http://localhost:3001). PostgreSQL is available on
`localhost:5432`; connection settings are in `.env`.

Turborepo starts both apps in parallel. Use `Ctrl+C` to stop them.
Its built-in terminal UI is enabled for task output and log selection.

## Run everything in Docker

```sh
pnpm dev:docker
```

Compose starts PostgreSQL and both apps with source mounted for hot reload.
Use `Ctrl+C` to stop the services. `pnpm down` stops and removes the containers
while keeping the database volume.

## Tasks

- `pnpm build` runs cached builds.
- `pnpm lint` runs workspace linters.
- `pnpm test` runs the backend test suite.
- `pnpm db:down` stops PostgreSQL.

The database data is stored in the `postgres_data` Docker volume and is retained
when the containers are stopped or removed. `docker compose down -v` deletes it.
