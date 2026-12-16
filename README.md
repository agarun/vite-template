# App Monorepo

TypeScript monorepo built with Vite 8, React 19, TanStack Router, TanStack Query, Oxc, Vitest, pnpm, Turborepo, and mise.

## Prerequisites

Install [mise](https://mise.jdx.dev/) to manage Node and pnpm automatically:

```sh
mise trust
mise install
```

## Development

```sh
pnpm install
pnpm dev
```

The web app runs at `http://localhost:5173`.

## Commands

| Command                  | Purpose                                                          |
| ------------------------ | ---------------------------------------------------------------- |
| `pnpm dev`               | Run apps in development mode via Turborepo                       |
| `pnpm build`             | Typecheck and build all workspaces                               |
| `pnpm test`              | Run Vitest suite in `tests/`                                     |
| `pnpm vitest run <path>` | Run a single test file                                           |
| `pnpm test:watch`        | Run Vitest in watch mode                                         |
| `pnpm lint`              | Run `oxlint` across the repo                                     |
| `pnpm lint:fix`          | Auto-fix lint issues with `oxlint --fix`                         |
| `pnpm format`            | Format files with `oxfmt`                                        |
| `pnpm format:check`      | Check formatting without modifying files                         |
| `pnpm docs:lint`         | Check Markdown links and `docs/README.md` index                  |
| `pnpm typecheck`         | Run TypeScript (`tsc --noEmit`) across the workspace             |
| `pnpm verify`            | Full gate: lint, format check, typecheck, docs:lint, test, build |

## Structure

- `apps/web`: Vite + React + TanStack Router + TanStack Query web app
- `packages/config`: Shared Vite config factory and TypeScript base configs
- `packages/shared`: Shared utilities and types
- `packages/ui`: Shared UI primitives built with StyleX and Base UI
- `{apps,packages}/*/tests/`: Per-workspace tests (Vitest + Testing Library + happy-dom)
- `docs/`: Architecture docs, agent conventions, plans, and ADRs (`docs/decisions/`)
