---
paths:
  - "src/TabFoot.Api/**"
---

# API

- Controllers only translate HTTP. Rules belong to the service, and SQL to the repository.
- Fixed route in lowercase and plural: `[Route("api/competicoes")]`.
- Declare every response with `ProducesResponseType`.
- Return 201 with the address on create, 204 on update and delete, 404 when the record
  does not exist, and 409 when it is in use.
- Errors use `ProblemDetails`. Never return the message of an exception.
- Receive `CancellationToken` in every action.
- Register each service and mapping profile in `Program.cs`.
- Classic C# with `this.`. Write the `using` lines: `ImplicitUsings` is off.

## Permissions

- Every action has `[Authorize(Policy = PermissionCodes.X)]`. `[AllowAnonymous]` needs
  explicit approval.
- A code is lowercase, `resource.action`. The standard actions are `consultar`, `gravar`
  (create and update) and `excluir`. Ask before creating another one.
- Add the code to `PermissionCodes`, in the constant and in `All`, and its profiles to
  `PermissionPolicies`. Never call `RequireRole` in another place.
- The profiles of each action come from the sheet. Never assume them.

## Secrets

- Secrets live in user-secrets or environment variables, never in `appsettings`.
- Do not read, list or print user-secrets. Ask the user to set them.
