---
name: angular-crud
description: Generates the Angular screens of a TabFoot entity (list, read, create, edit, delete and report) from its API contract. Use when the user names an entity or asks for a screen, page, form, list or report, for example "com base na entidade Time, gere as telas" or "crie a tela de cadastro de competições".
---

# Angular screens for an entity

The user gives an entity name, such as `Competicao`. Generate every screen the
contract supports, unless the user asks for only some.

## 1. Understand the entity

- Find its operations and DTOs in `docs/openapi.json`. If the file or the entity is
  missing, stop: say that the API must expose it first. Do not guess.
- Read, without changing, the request class in the DataAccess submodule when it is
  available: `../../submodules/ARVTech.DataAccess/src/ARVTech.DataAccess.Contracts/TabFoot/Requests/<Entity>Request.cs`.
  It has the validation messages and the rules between fields, which the contract
  does not show.
- Read `docs/screens/<feature>.md`. If it does not exist, draft it from
  `docs/screens/_modelo.md`, in Portuguese, and show it to the user.
- Check that every field in the spec exists in the contract. Report differences.

## 2. Look at the model

`src/app/features/competitions/` is the approved model. Open all its files and copy
their structure, names and tests. Change only what the new entity requires.

- Reuse what is in `core/` and `shared/`: `PagedResult`, `readErrorMessage`,
  `NotificationService`, `unsavedChangesGuard`, `ConfirmDialog`, `fieldError` and
  `LocalDatePipe`. Never create a second version.
- A feature must not import from another one. When the new entity needs a function that
  only exists in `competitions`, such as `readPageNumber` or `readDate`, move it to
  `shared/` and update both.

## 3. Propose

If `.claude/rules/layout.md` says the layout is not approved, follow what it says before
generating.

Show a short list: endpoints found, screens, files to create or change, and doubts.
Wait for approval.

## 4. Generate

Create only what is required inside `src/app/features/<feature>/`:

1. `models/`: typed requests and responses.
2. `data-access/`: the API service.
3. `pages/` and `components/`: the modes in `.claude/rules/screens.md`, with the look
   in `.claude/rules/layout.md` and one form component shared by read, create and
   edit.
4. `<feature>.routes.ts`: lazy routes, registered in `app.routes.ts`, and the menu
   link in the sidebar.
5. Focused tests for the service and the main page.

## 5. Validate

1. Run `npm run build` and fix every error.
2. Run `npm test -- --watch=false` and fix what this change broke.
3. Compare the result with the spec, item by item.
4. Report the files, the endpoints used, the results and the limitations.

## 6. Learn from corrections

When the user corrects something that would also apply to other screens, fix it and
propose the one-line change to the right file, then wait for approval:

- Behavior of every screen: `.claude/rules/screens.md`
- Look: `.claude/rules/layout.md`
- Only this screen: `docs/screens/<feature>.md`
- Order of work: this skill

Prefer changing an existing line to adding a new one.
