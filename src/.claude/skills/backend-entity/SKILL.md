---
name: backend-entity
description: Generates the backend of a TabFoot entity (table script, stored procedures, DataAccess classes and API controller) from the Competicao model. Use when the user asks for the backend, API, endpoints or data access of an entity, for example "gere o backend da entidade Local".
---

# Backend of an entity

`Competicao` is the approved model. Open its files before writing and copy their
structure. Change only what the new entity requires.

## 1. Understand

Ask for what is missing: fields, types, sizes, required fields, rules between
fields, filters, sortable columns and foreign keys. Never invent a field or a rule.

## 2. Propose

List the files to create or change, the endpoints, the authorization policy of each
one, and the doubts. Wait for approval.

## 3. Generate

In `submodules/ARVTech.DataAccess`, in this order:

1. `db/TabFoot/Scripts`: the table.
2. `db/TabFoot/StoredProcedures`: insert, update, delete and get by id.
3. `src/ARVTech.DataAccess.Domain/Entities/TabFoot`: the entity, with `[Table]` and
   `[Key]`.
4. `src/ARVTech.DataAccess.Contracts/TabFoot`: request, response, filter request and
   order enum.
5. `src/ARVTech.DataAccess.CQRS`: command and query.
6. `src/ARVTech.DataAccess.Infrastructure`: repository, its interface, and its property
   in `IUnitOfWorkRepositoryTabFoot` and `UnitOfWorkSqlServerRepositoryTabFoot`.
7. `src/ARVTech.DataAccess.Service/TabFoot`: service, its interface and the mapping
   profile.

In `src/TabFoot.Api`:

8. `Controllers`: the controller, with a fixed lowercase route.
9. `Program.cs`: the service and the mapping profile.

## 4. Rules

- Async only, with `CancellationToken` in every layer. No synchronous version.
- Writes use `BeginTransactionAsync`, `CommitTransactionAsync`, and `RollbackAsync` in
  the `catch`. Commit and rollback take no token.
- One unit of work runs one command at a time. Never use `Task.WhenAll` on it.
- Classic C# with `this.`. Business names in Portuguese, infrastructure in English.
- `Descricao` for things, `Nome` for people.
- Interfaces are documented. Classes use `/// <inheritdoc />`. No empty `<summary>`.
- Order enums have no JSON attribute. `Program.cs` already writes them as text.
- No `NOLOCK` and no `READ UNCOMMITTED`, even if the model still has them.
- Scripts never drop a table that may hold data.
- Values always go as parameters. Never concatenate input into SQL.
- Never write a secret or a connection string in a file.
- Every action has its policy. Anonymous access needs explicit approval.

## 5. Validate

1. Build the solution and fix every error.
2. Add the requests to `TabFoot.Api.http`.
3. Report the files, the results and what was not tested. Never say that the database
   was tested if it was not.
