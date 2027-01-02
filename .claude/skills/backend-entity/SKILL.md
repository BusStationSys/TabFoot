---
name: backend-entity
description: Generates only the backend of a TabFoot entity (database, DataAccess classes and API controller) from its approved sheet. Use when the user asks for the backend, API, endpoints or data access of an entity, for example "gere o backend da entidade Local".
---

# Backend of an entity

## 1. Understand

Read `docs/entities/<entity>.md`. If it does not exist, fill `docs/entities/_modelo.md`
with what the user said and ask for what is missing. Never invent a field, a rule or a
permission.

## 2. Propose

Show the sheet, the files to create or change, the endpoints, and the doubts. After the
approval, set `Situação: aprovada` in the sheet.

## 3. Generate

Call one agent at a time, in this order, with the path of the sheet and the report of the
previous one:

1. `database-developer`
2. `dataaccess-developer`
3. `api-developer`

If one returns `BLOCKED`, ask the user its questions, update the sheet and call it again.
If one returns `FAILED`, stop and show the reason.

## 4. Validate

1. Call `code-reviewer`. Show its findings before fixing them.
2. Tell the user the order of the scripts to run and the endpoints to test.
3. Never say that the database was tested if it was not.

The rules of each layer are in `.claude/rules`. Do not repeat them here.
