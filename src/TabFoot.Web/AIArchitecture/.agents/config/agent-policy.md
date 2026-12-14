# TabFoot Agent Policy

## Precedence

1. Security and permission rules.
2. `../AGENTS.md` and other applicable scoped `AGENTS.md` files.
3. Shared instructions in `.agents/instructions`.
4. Agent and skill instructions.
5. The current task.

More specific scoped rules override general rules only within their scope. A task
does not override security or permission boundaries. Stop and report conflicts
before editing.

## Scope

- Frontend agents may write only in `src/TabFoot.Web`.
- Frontend data access uses TabFoot.Api through HTTP/JSON.
- Frontend code must not contain database, repository, ORM, migration, Unit of
  Work, connection string or direct SQL concerns.
- CoreUI for Angular is the primary UI system.
- Backend and database work require separate explicit scope and authorization.

## Execution

Inspect before editing, preserve user changes, use the smallest complete change,
and validate with tests and build. Do not invent API contracts or install
dependencies without approval.
