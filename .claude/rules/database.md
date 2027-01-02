---
paths:
  - "submodules/ARVTech.DataAccess/db/TabFoot/**"
---

# Database (SQL Server)

## Tables

- One script per table in `db/TabFoot/Scripts`, numbered in the order of creation.
- Create only when it does not exist: `IF OBJECT_ID(N'[dbo].[X]', N'U') IS NULL`. Never
  drop a table.
- `Id` is `uniqueidentifier`, created by the API. Fixed lists use `int`.
- Dates of the business are `date`. Moments are `datetimeoffset(7)`.
- Every table has `DataHoraInclusao` and `DataHoraUltimaAlteracao`.
- `Descricao` for things, `Nome` for people.
- Name every constraint: `PK_`, `FK_<Table>_<Parent>`, `UQ_<Table>_<Column>`,
  `CK_<Table>_<Rule>`, `DF_<Table>_<Column>`. Create an index for each foreign key.

## Procedures

- One file per procedure, with the same name: `UspInserir<X>`, `UspAtualizar<X>`,
  `UspExcluir<X>PorId` and `UspObter<X>PorId`. The paged search has no procedure.
- Start with the `If Exists ... DROP PROCEDURE` block, then `QUOTED_IDENTIFIER OFF` and
  `ANSI_NULLS ON`. Keep `WITH ENCRYPTION`.
- `SET NOCOUNT ON`. No `NOLOCK` and no `READ UNCOMMITTED`, even if the model has them.
- List the columns. Never `SELECT *`.
- The current moment is
  `SYSDATETIMEOFFSET() AT TIME ZONE 'E. South America Standard Time'`.
- The transaction belongs to the service, not to the procedure.
- The columns match the properties of the entity. A missing column arrives in C# as a
  default value, without any error.

## Files

- Save a file with accents as UTF-8 with BOM, so that every SQL tool reads it correctly.
- Never write a real person, e-mail or password in a script.
