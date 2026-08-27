# TaskFlow

A small full-stack task manager used to exercise the Cursor Cloud Agent
development environment end to end. It is deliberately dependency-light (no
database) so it runs anywhere `npm install` works.

## Stack

- **web** — React 18 + TypeScript, bundled with Vite. Dev server on port `5173`,
  proxies `/api` to the backend.
- **server** — Express 5-style REST API in TypeScript, run with `tsx`. Listens on
  port `3001`. Tasks are held in an in-memory store.

The two packages are wired together as npm workspaces, so a single
`npm install` at the repo root sets up everything.

## Getting started

```bash
npm install      # install all workspace dependencies
npm run dev      # start API (3001) + web (5173) together
```

Then open http://localhost:5173 and add, complete, and delete tasks.

## Common commands

| Command            | What it does                                  |
| ------------------ | --------------------------------------------- |
| `npm run dev`      | Run API + web dev servers concurrently        |
| `npm run dev:server` | Run only the API (`tsx watch`)              |
| `npm run dev:web`  | Run only the web dev server (`vite`)          |
| `npm run build`    | Type-check + build server and web             |
| `npm run typecheck`| Type-check both packages                      |
| `npm run lint`     | Lint the whole repo with ESLint               |
| `npm test`         | Run the server unit tests (`node --test`)     |

## API

| Method   | Path              | Description         |
| -------- | ----------------- | ------------------- |
| `GET`    | `/api/health`     | Health probe        |
| `GET`    | `/api/tasks`      | List tasks          |
| `POST`   | `/api/tasks`      | Create a task       |
| `PATCH`  | `/api/tasks/:id`  | Toggle task done    |
| `DELETE` | `/api/tasks/:id`  | Delete a task       |

## Cloud Agent environment

The dev environment is defined in [`.cursor/environment.json`](.cursor/environment.json):

- `install` runs `npm install` to prepare all workspace dependencies.
- Two `terminals` run the API and web dev servers so their logs stay visible.
