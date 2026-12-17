# Project instructions

## Plan and delivery

- Read [the architecture](docs/architecture.md) and [the ten-week implementation plan](docs/implementation-plan.md) before changing the project. Identify the current week, issue, prerequisites, and exit criteria.
- Check the implementation against the plan when you start work, after significant changes, and before reporting completion. Update the plan and the relevant issue when verified work changes their status. Record any agreed change in scope or dependencies and keep the remaining order accurate.
- Use pnpm from the repository root and keep the lockfile current. Keep deployable applications under `apps/` and share contracts across applications when a second consumer needs them.
- Use synthetic customer data in shared environments, tests, recordings, and GitHub artifacts. Keep credentials, documents, and raw browser frames out of logs and public artifacts.

## Required tests

- Every new or changed behavior needs unit tests. Give every component its own integration coverage, including controllers, services, repositories, adapters, workers, and React components. Cover every major user flow with Playwright acceptance tests that reproduce the user's actions and assert visible outcomes. Cover changed failure and recovery behavior at the relevant layer.
- Start the relevant container services for database, cache, storage, and other infrastructure tests locally and in CI. Use real PostgreSQL, Redis, and object storage whenever the subject uses them, at any test layer. Keep pure unit tests deterministic. Use isolated fixtures and per-test or per-worker namespaces as appropriate. Never substitute fake, stubbed, or in-memory persistence for these services.
- For third-party model, search, or transcription calls, use a deterministic fixture at the provider boundary in CI. Keep application wiring and storage real. Keep live provider checks separate.
- Run the applicable build, type-check, unit, integration, migration, and acceptance checks. Report commands and results accurately. A skipped or blocked check does not satisfy the issue's exit criteria.
