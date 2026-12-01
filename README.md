# Quiz Test App

Monorepo with a Next.js frontend, NestJS backend, and PostgreSQL database.

## Develop locally

```sh
cp -n .env.example .env
cp -n apps/backend/.env.example apps/backend/.env
cp -n apps/frontend/.env.example apps/frontend/.env
pnpm install
pnpm db:up
pnpm dev
```

The `cp -n` commands create the local files only when they do not already
exist, so they will not overwrite your local settings.

Open the frontend at [http://localhost:3000](http://localhost:3000) and the API
at [http://localhost:3001](http://localhost:3001). PostgreSQL is available on
`localhost:5432`. Compose binds PostgreSQL only to the local loopback interface;
the example credentials and Compose setup are for local development, not public
deployments.

The root `.env` configures Docker Compose: PostgreSQL credentials, host ports,
and the frontend origin allowed by the backend. `apps/backend/.env` supplies
`DATABASE_URL` to Prisma CLI commands and `FRONTEND_URL` for local CORS.
`apps/frontend/.env` supplies `NEXT_PUBLIC_API_URL`, the API address used by the
browser. Keep the database credentials and port in both database configuration
files in sync if you change the defaults. When developing locally, the default
API URL and frontend origin are `http://localhost:3001` and
`http://localhost:3000`.

Environment files are ignored by Git; commit only the `.env.example` files.

Turborepo starts both apps in parallel. Use `Ctrl+C` to stop them.
Its built-in terminal UI is enabled for task output and log selection.

## Prisma

The backend provides Prisma through the global `PrismaService`, backed by the
PostgreSQL adapter. The client is generated automatically before backend
development and builds. Models live in `apps/backend/prisma/schema.prisma`.

Create and apply a development migration after changing the schema:

```sh
pnpm --filter backend prisma:migrate --name init
```

Use a different migration name in place of `init` for later schema changes.

## Run everything in Docker

```sh
pnpm dev:docker
```

Create the root `.env` from `.env.example` first if you need to customize
credentials or host ports. Compose starts PostgreSQL and both apps with source
mounted for hot reload, then returns to the shell. Use `pnpm down` to stop and
remove the containers while keeping the database volume.

## Tasks

- `pnpm build` runs cached builds.
- `pnpm lint` runs workspace linters.
- `pnpm test` runs the backend test suite.
- `pnpm db:down` stops PostgreSQL.

The database data is stored in the `postgres_data` Docker volume and is retained
when the containers are stopped or removed. `docker compose down -v` deletes it.
