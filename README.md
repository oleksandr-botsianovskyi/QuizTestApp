# Quiz Builder

A full-stack application for creating and managing quizzes. Build quizzes with
Boolean, short-answer, and multiple-choice questions, browse them in a
dashboard, and view their structure on a read-only details page.

## Features

- Create quizzes with one or more questions.
- Add Boolean, Input, and Checkbox question types.
- Dynamically add and remove questions and answer options.
- Mark one or more correct options for Boolean and Checkbox questions.
- Browse quizzes, view question counts, open quiz details, and delete quizzes.
- Validate quiz data in the frontend and backend.

## Tech stack

- Frontend: Next.js, React, TypeScript, React Hook Form, Zod, Tailwind CSS.
- Backend: NestJS, TypeScript, Prisma.
- Database: PostgreSQL.
- Workspace: pnpm and Turborepo.

## Project structure

```text
.
├── apps/
│   ├── backend/
│   │   ├── prisma/                 # Prisma schema and database migrations
│   │   └── src/
│   │       └── quizzes/            # Quiz API, DTOs, service, and tests
│   └── frontend/
│       └── src/
│           ├── app/                # Dashboard, create, and detail pages
│           ├── components/         # Shared quiz UI
│           └── lib/                # API client and form schema
├── compose.yaml
├── package.json
└── README.md
```

## Requirements

- Node.js 24 and Corepack (the repository pins pnpm 12).
- Docker Engine with Docker Compose.

> This is an assessment/demo application and currently has no user
> authentication. Run it locally or in a trusted environment; do not expose the
> API to untrusted networks. The PostgreSQL port is bound to the local loopback
> interface by default.

## Run locally

Create local environment files from the examples. The `cp -n` option preserves
existing files:

```sh
cp -n .env.example .env
cp -n apps/backend/.env.example apps/backend/.env
cp -n apps/frontend/.env.example apps/frontend/.env
corepack enable
pnpm install
pnpm db:up
pnpm --filter backend exec prisma migrate deploy --config prisma7.config.ts
pnpm dev
```

Turborepo starts the frontend and backend in parallel. Open:

- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend API: [http://localhost:3001](http://localhost:3001)
- PostgreSQL: `localhost:5432`

Use `Ctrl+C` to stop the apps. Run `pnpm db:down` to stop PostgreSQL while
keeping its data. Run `pnpm down` to stop and remove the Compose containers and
network; the database volume is retained.

## Environment configuration

- The root `.env` is used by Docker Compose for database credentials, published
  ports, and the frontend origin allowed by the backend.
- `apps/backend/.env` provides `DATABASE_URL` to Prisma CLI commands and
  `FRONTEND_URL` for local CORS.
- `apps/frontend/.env` provides `NEXT_PUBLIC_API_URL`, the API URL used by the
  browser.

If you change the database credentials or port, keep the root and backend
environment values in sync. Environment files are ignored by Git; only commit
the `.env.example` templates. The example credentials are for local development
only.

## API endpoints

| Method   | Endpoint       | Description                                      |
| -------- | -------------- | ------------------------------------------------ |
| `POST`   | `/quizzes`     | Create a quiz with questions and options.        |
| `GET`    | `/quizzes`     | List quizzes with their question counts.         |
| `GET`    | `/quizzes/:id` | Get a quiz with its questions and options.       |
| `DELETE` | `/quizzes/:id` | Delete a quiz and its related questions/options. |

The API is available at `http://localhost:3001`. Boolean questions require
`True` and `False` options with exactly one correct answer. Checkbox questions
require at least two options and one correct answer. Input questions do not
include options.

## Create a sample quiz

You can use the builder at [http://localhost:3000/create](http://localhost:3000/create),
or create a sample directly through the API:

```sh
curl -X POST http://localhost:3001/quizzes \
  -H 'Content-Type: application/json' \
  -d '{
    "title": "Web Development Basics",
    "questions": [
      {
        "text": "Is HTML a markup language?",
        "type": "BOOLEAN",
        "options": [
          { "text": "True", "isCorrect": true },
          { "text": "False", "isCorrect": false }
        ]
      },
      {
        "text": "What does CSS control on a web page?",
        "type": "INPUT"
      },
      {
        "text": "Which are JavaScript primitive types?",
        "type": "CHECKBOX",
        "options": [
          { "text": "String", "isCorrect": true },
          { "text": "Boolean", "isCorrect": true },
          { "text": "Array", "isCorrect": false }
        ]
      }
    ]
  }'
```

The response contains the new quiz ID. Open `/quizzes` in the frontend to see
the quiz, or use `GET /quizzes/:id` to retrieve its full details.

## Database and Prisma

The Prisma schema is in `apps/backend/prisma/schema.prisma`; migrations are in
`apps/backend/prisma/migrations/`. The backend generates the Prisma client
before development and builds. After changing the schema, create and apply a
development migration with:

```sh
pnpm --filter backend exec prisma migrate dev --name <migration-name> --config prisma7.config.ts
```

## Run the apps in Docker

After creating the root `.env` and applying the database migration, start the
Compose-based development environment with:

```sh
pnpm dev:docker
```

The frontend and backend source directories are mounted for hot reload. Stop
and remove the containers with `pnpm down`; the `postgres_data` volume is kept.
To delete the database volume as well, run `docker compose down -v`.

## Quality checks

```sh
pnpm format
pnpm format:check
pnpm lint
pnpm test
pnpm build
```

`pnpm format` formats the repository's supported files with Prettier and formats
the Prisma schema with Prisma's formatter. `pnpm format:check` verifies
Prettier-supported files. `pnpm test` runs the backend test suite.
