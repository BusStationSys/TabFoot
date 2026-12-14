# Permissions

## Default frontend scope

Frontend agents may read and write within `src/TabFoot.Web` to create or update
components, templates, styles, services, models, routes, tests and documentation.
Preserve unrelated user changes.

## Approval required

- Delete or replace existing files.
- Install or update dependencies.
- Modify `package.json`, lockfiles, `angular.json` or TypeScript configuration.
- Change global configuration, authentication or CoreUI foundations.
- Modify CI/CD, backend or database projects.
- Run destructive Git, filesystem or database commands.

Describe the operation, affected files, reason and impact, then wait for explicit
approval.

## Frontend prohibitions

- No SQL, database drivers, connection strings, server addresses, repositories,
  ORM, migrations or Unit of Work.
- No access to backend persistence internals.
- No direct HTTP call from a component.
- No invented endpoint, method, DTO or authentication mechanism.
- No dependency introduced solely to replace an existing Angular or CoreUI
  capability.

Backend source may be read only when an authorized contract review requires it.
Terminal use and Git operations remain subject to runtime permissions.

## Reporting

Report created/modified/deleted files, validation commands and results, and any
remaining limitations.
