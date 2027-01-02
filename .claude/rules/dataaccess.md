---
paths:
  - "submodules/ARVTech.DataAccess/src/**/*.cs"
---

# DataAccess (C#)

- Async only, with `CancellationToken` in every layer. No synchronous version.
- Writes use `BeginTransactionAsync`, `CommitTransactionAsync`, and `RollbackAsync` in the
  `catch`. Commit and rollback take no token.
- One unit of work runs one command at a time. Never use `Task.WhenAll` on it.
- Do not hold a connection while doing slow work that does not need it.
- Values always go as parameters. Never concatenate input into SQL.
- Classic C# with `this.`. Business names in Portuguese, infrastructure in English.
- Entities have `[Table]` and `[Key]`. They are never returned by the API.
- Interfaces are documented. Classes use `/// <inheritdoc />`. No empty `<summary>`.
- Order enums have no JSON attribute. `Program.cs` already writes them as text.
- Validation messages are in Portuguese, in the request class.
- `ImplicitUsings` is on in Service and CQRS, and off in Infrastructure, Contracts and
  Domain. Write the `using` lines there.
- Domain does not reference Contracts.
- Never put a password, hash or token in a response, a log, an error message or a
  `ToString()`.
