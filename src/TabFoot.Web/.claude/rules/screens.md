# Screens

How every registration screen behaves. What is specific to one screen (columns,
filters, fields, tabs) is in `docs/screens/<feature>.md`. If a screen spec
contradicts this file, the spec wins for that screen only.

## Modes

| Mode | Route | Purpose |
|---|---|---|
| Search | `/app/<feature>` | Filters, grid and access to the other modes |
| Read | `/app/<feature>/:id` | One record, nothing editable |
| Create | `/app/<feature>/new` | Empty form with defaults |
| Edit | `/app/<feature>/:id/edit` | Form filled with the record |
| Report | `/app/<feature>/report` | Search result ready to print |

Register `new` and `report` before `:id` in the routes.

- Read, Create and Edit share one form component with a `mode` input of type
  `'read' | 'create' | 'edit'`. Do not build three copies of the layout.
- Generate only the modes the API contract supports.

## Search

- Order on the page: title and the create button, named after the record
  ("Nova competição"), filters, grid, pagination.
- Use `@swimlane/ngx-datatable` for the main grid, already installed. Sort and
  paginate in the browser, 10 rows per page, while the endpoint returns the whole
  list. When the contract has pagination, use it.
- Clicking the main column opens Read. The last column has the actions: view, edit
  and delete, as icon buttons with an accessible name.
- Text left, numbers right, dates and status centered.
- Keep filters, sorting and page in the query string, so that going back restores
  the search.
- Tell apart "no records yet" (offer the create button) from "no results for these filters"
  (offer "Limpar filtros").

## Read

- Show values as text, not as disabled inputs. Show an empty value as "—".
- Actions: "Editar", "Excluir" and "Voltar".
- Show audit dates only here, at the end, in small text.

## Create and edit

- Two columns on desktop and one on mobile. Long text takes the full width.
- Actions at the end: "Salvar" (primary) and "Cancelar".
- Mark required fields with `*`. Show the error below the field after it is touched
  or after a save attempt. On an invalid save, focus the first invalid field.
- While saving, disable "Salvar" and show progress, to avoid a double submit.
- After saving, open Read and show a success toast.
- Ask for confirmation before leaving with unsaved changes.
- Never send or edit the Id or audit dates.

## Fields

| Data | Control | Display |
|---|---|---|
| Short text | Text input with the contract's maximum length | As is |
| Long text | Textarea | Keep line breaks |
| Whole number | Number input with `min`, `max` and step 1 | `1.234` |
| Date | `type="date"` | `dd/MM/yyyy` |
| Date and time | `type="datetime-local"` | `dd/MM/yyyy HH:mm` |
| Yes or no | Switch | "Sim" or "Não" |
| Up to 5 fixed options | Select | Description, never the code |
| Record from another feature | Searchable select fed by its API | Name, never the Id |

- Handle date-only values as `yyyy-MM-dd` strings. Do not convert them with
  `new Date()`: in Brazil the time zone moves them to the previous day.

## Tabs

- Use CoreUI tabs only when there are two or more groups. With one group, show no
  tabs.
- The first tab is always "Dados", with the record's own fields.
- Each list of child records gets its own tab. In Create mode these tabs are
  disabled until the record is saved, because children need the parent's Id.
- "Salvar" belongs to "Dados". Child records are saved one at a time, in a modal.
- Show an error mark on a tab that contains an invalid field.

## Child grids

- Use the CoreUI table inside tabs, with an "Adicionar" button above it.
- In Read mode, hide add, edit and delete.

## Report

- Open it from Search with a "Relatório" button that carries the current filters and
  sorting in the query string.
- Show the title, the filters used, the issue date and time, all the rows without
  pagination and the total of records.
- "Imprimir" calls `window.print()`. The print style shows only the report, on A4, and
  repeats the table header on every page. The browser also saves it as PDF, so do not
  add a PDF library.
- It uses the same endpoint as Search. A report with other data needs its own endpoint.

## Delete

- Always confirm in a CoreUI modal that names the record. "Cancelar" gets the
  initial focus.
- After deleting, return to Search and show a success toast.

## API errors

The interceptor delivers an `ApiError`. The API body is in `details`.

| Status | What to do |
|---|---|
| 0 | Show the message and a "Tentar novamente" button |
| 400 | Show each item of `details.errors` below its field, matching names without regard to case. Show the others in an alert |
| 404 | Show "Registro não encontrado" with a link to Search |
| 409 | Show `details.detail` in an alert and stay on the page |
| Others | Show the generic message. Never show technical details |

Never discard what the user typed because of an error.
