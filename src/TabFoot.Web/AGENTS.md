# TabFoot.Web

TabFoot manages button football tournaments (Brazilian "futebol de mesa" or
"futebol de botão", not foosball). This folder is the Angular 22 frontend. It
consumes `TabFoot.Api` (ASP.NET Core, .NET 10) through HTTP/JSON.

The product may later support regular football competitions, such as the World
Cup or the Brazilian league. Do not build for that now. Just avoid names tied to
button football when a general one fits, such as `Competition`, `Match`, `Round`
and `Standing`. API names always take priority.

## Boundaries

- Write only inside this folder. Backend and database work need a separate,
  explicit request.
- The frontend never contains SQL, connection strings, repositories, ORM, Unit of
  Work or migrations. All domain data comes from `TabFoot.Api`.

## Ask before

- Deleting a file or replacing its whole content. Normal edits to files in this
  folder are allowed.
- Installing or updating dependencies.
- Changing `package.json`, lockfiles, `angular.json`, TypeScript configuration,
  authentication, routing conventions, state strategy or CoreUI foundations.
- Making a substantial architectural change. Explain the proposal first.