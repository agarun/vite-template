# Architecture

## Workspace Layout

```
apps/
  web/              Vite 8 + React 19 SPA (TanStack Router + TanStack Query)
    src/
    tests/
packages/
  config/           Shared Vite config factory (@starter/config) and tsconfig bases
  shared/           Shared utilities and pure helpers (@starter/shared)
    src/
    tests/
  ui/               Shared UI primitives built with StyleX + Base UI (@starter/ui)
    src/
    tests/
docs/
  decisions/        Architecture Decision Records (ADRs)
  plans/            Temporary plans for unbuilt work
```

## Dependency Flow

- `apps/*` may depend on `packages/*` via `workspace:*`.
- `packages/shared` and `packages/ui` must not depend on `apps/*`.
- `packages/config` holds build, test-setup, and compiler configuration only; keep runtime code out of it.
- Shared third-party dependency versions are centralized in `pnpm-workspace.yaml` under `catalog:`.

## Frontend Data, Routing & Styling

- File-based routing in `apps/web/src/routes/` is compiled into `apps/web/src/routeTree.gen.ts` by `@tanstack/router-plugin/vite` with automatic route code splitting.
- A single `QueryClient` instance is created in `apps/web/src/router.tsx` and passed into TanStack Router's route context so route loaders can prefetch via `context.queryClient.query({ ...options, staleTime: 'static' })`.
- UI components in `packages/ui` use `@base-ui/react` for accessible headless behavior and `@stylexjs/stylex` for zero-runtime atomic CSS, compiled via `@stylexjs/unplugin/vite` in `packages/config/src/vite.ts`.
- Production builds use Vite 8 (Rolldown) with explicit vendor chunk groups (`vendor-react`, `vendor-tanstack`, `vendor-stylex`).
