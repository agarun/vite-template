# Working in This Repo as an Agent

Detailed rules for AI coding agents working in this repository. [`AGENTS.md`](../AGENTS.md) is the short pointer loaded every session; this page holds the details.

## Where a New Fact Goes

- Code, a doc, or `git log` already says it: write nothing.
- How a system or feature works now: `docs/architecture.md` or a page in `docs/` (listed in [`docs/README.md`](README.md)).
- Work not built yet: a plan in `docs/plans/`.
- Why a design choice exists (so a future editor does not undo it by mistake): `docs/decisions/<topic>.md`.
- Something every session needs before starting: `AGENTS.md` (keep it short; remove something of equal size when adding).

## Frontend Testing

- Keep frontend tests lean. Prefer unit tests for pure utilities, data transforms, custom hooks, and non-trivial state logic.
- Add component or route tests only for high-value user flows and real regressions. Do not test static markup, CSS classes, third-party library internals, or mirror every component 1:1 with a test file.
- Test user-visible behavior, not implementation details. Do not add test-only props or production seams.
- Run a single test file (`pnpm vitest run <path>`) while iterating; run `pnpm verify` once before finishing code changes (skip for docs-only edits).

## Writing Durable Docs

- Record constraints, invariants, gotchas, and decisions with their rationale.
- Quote exact commands, flags, paths, and limits.
- Avoid status lines ("WIP", "next step", "uncommitted") in reference docs; put temporary state in `docs/plans/` and delete it when done.

## Multi-Developer & Parallel-Session Etiquette

- Check `git status` before staging or formatting repo-wide so you do not sweep up unrelated changes.
- Keep `AGENTS.md` and `docs/` free of machine-specific paths, personal credentials, or local hostnames.
