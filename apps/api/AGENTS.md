# LoopBack 4 API

Use [Relay at commit 7813124](https://github.com/Aron0228/relay/tree/7813124/apps/api) as the style reference for LoopBack patterns. Its application class, workspace controller, run repository, datasource, SQL migrations, and integration tests provide examples. Apply those conventions to this application's domain.

- Put decorated HTTP endpoints in controllers under `src/controllers`. Keep them focused on OpenAPI contracts, request validation, identity, authorization, HTTP errors, and delegation.
- Put workflow decisions, state transitions, and transaction boundaries in services. Resolve dependencies through LoopBack injection. Prefer typed, named bindings that are available to tests and consistently register lifecycle-managed dependencies in the application.
- Use typed LoopBack entities for persisted data and PostgreSQL repositories for queries and relations. Use `DefaultTransactionalRepository` for operations that need transactions. Pass through the transaction to every participating repository call. Test ownership and failure paths with real data.
- Enforce resource ownership at the API boundary and at data access for user-scoped records. Validate third-party and tool payloads. Treat the approval decision as application state and scope it to an exact action, parameters, user, and run.
- Test each controller through the running LoopBack HTTP server. Instantiate services through production bindings in integration tests and exercise every repository against a migrated PostgreSQL instance.

## PostgreSQL migrations

- Use `db-migrate` for every schema change. Set `DATABASE_URL` to a development database and from the repo root run `pnpm --filter @pw-agent/api migrate:create descriptive-name --sql-file`. Commit the generated timestamped JavaScript migration and its paired files in `migrations/sqls/`. Keep its `up` and `down` paths executable and update the matching LoopBack models and repositories in the same change.
- Use `DATABASE_URL` to select the target. On a disposable PostgreSQL instance run `pnpm --filter @pw-agent/api migrate:up`, `pnpm --filter @pw-agent/api migrate:down`, then `migrate:up` again. Assert schema, constraints, and backfill results with fixtures. Verify both a clean install and upgrade from the previous schema for changes that affect existing data.
- Preserve applied migration files. Add a new migration to correct a deployed schema. Stage incompatible changes across releases when existing rows or readers need a transition. Document any unavoidable operational rollback limitations in the migration and issue.
- Run migrations as an explicit release step with one writer. Keep schema creation and mutation out of application startup and LoopBack auto-migration.
