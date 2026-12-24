# TabFoot.Web

TabFoot manages button football tournaments (Brazilian "futebol de mesa" or
"futebol de botão", not foosball). This folder is the Angular 22 frontend. It
consumes `TabFoot.Api` (ASP.NET Core, .NET 10) through HTTP/JSON.

The product may later support regular football competitions, such as the World
Cup or the Brazilian league. Do not build for that now. Just avoid names tied to
button football when a general one fits, such as `Competition`, `Match`, `Round`
and `Standing`. API names always take priority.

## Commands

Run from this folder, where `package.json` is:

- Build: `npm run build`
- Test: `npm test -- --watch=false`

## Boundaries

- Write only inside this folder. Backend and database work need a separate,
  explicit request.
- The frontend never contains SQL, connection strings, repositories, ORM, Unit of
  Work or migrations. All domain data comes from `TabFoot.Api`.
- Never invent endpoints, verbs, DTO properties, pagination, error shapes or
  authentication. The API contract is `docs/openapi.json`. If the file or the
  operation is missing, stop and ask.
- Business rules and authorization belong to the backend.

## Ask before

- Deleting a file or replacing its whole content. Normal edits to files in this
  folder are allowed.
- Installing or updating dependencies.
- Changing `package.json`, lockfiles, `angular.json`, TypeScript configuration,
  authentication, routing conventions, state strategy or CoreUI foundations.
- Making a substantial architectural change. Explain the proposal first.

## How to work

1. Inspect similar features and shared components before editing.
2. Make the smallest complete change and preserve existing behavior.
3. Follow the detailed rules in `.claude/rules/`: `angular.md`,
   `architecture.md`, `api-contracts.md`, `coreui.md`, `layout.md`,
   `naming.md`,
   `screens.md`, `security.md`, `testing.md`. The spec of each screen is in
   `docs/screens/`.
4. If two rules conflict, stop and report the conflict.

## Done means

- The production build and relevant tests pass.
- CoreUI and the established layouts were reused.
- No backend or database file was changed.
- No secret, speculative endpoint or unapproved dependency was added.
- The final report lists created, modified and deleted files, the commands run
  with their results, and any remaining limitation.