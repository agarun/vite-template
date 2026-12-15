# Summary

TypeScript pnpm + Turborepo monorepo:

- `apps/web`: Vite + React + TanStack Router + TanStack Query app
- `packages/config`: shared Vite config factory and TypeScript base configs
- `packages/shared`: shared utilities and types
- `packages/ui`: shared UI primitives (StyleX + Base UI)
- `{apps,packages}/*/tests/`: Vitest unit and integration tests per workspace

See [`docs/architecture.md`](docs/architecture.md) for layout and data flow.

## Documentation

Reference docs ([`docs/README.md`](docs/README.md) lists every page):

- [`docs/architecture.md`](docs/architecture.md): workspace boundaries, routing, and data flow
- [`docs/agents.md`](docs/agents.md): where facts go, frontend testing rules, and parallel-session rules
- [`docs/decisions/`](docs/decisions/): architecture decision records

## Conventions

- Toolchain is pinned in `mise.toml` (personal overrides go in `mise.local.toml`).
- Shared dependency versions live in `pnpm-workspace.yaml` under `catalog:`.
- Formatting and linting use Oxc: `pnpm format` (`oxfmt`) and `pnpm lint` (`oxlint`). Never run Prettier or ESLint.
- Pre-commit hooks run via `lefthook` (`lefthook.yml`).
- Run `pnpm vitest run <path>` while iterating and `pnpm verify` before finishing code changes.
- Comments default to none. Write a comment only when the code cannot express a non-obvious constraint or invariant.
- Do not add AI co-author or `Co-Authored-By` trailers to commits.
- Do not commit, push, or rewrite history unless asked. Use Conventional Commits when committing.
