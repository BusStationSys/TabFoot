# TabFoot

TabFoot manages button football tournaments (Brazilian "futebol de mesa"). Always start
Claude Code from this folder, so that every agent, rule and skill is available.

## Map

| Folder | Content |
|---|---|
| `src/TabFoot.Api` | ASP.NET Core API, .NET 10 |
| `src/TabFoot.Web` | Angular 22 frontend, with its own `AGENTS.md` and `.claude/rules` |
| `submodules/ARVTech.DataAccess` | Database scripts and data classes. It is another repository, shared with other systems |
| `docs/entities` | One sheet per entity: what to build |
| `.claude/agents` | One specialist per layer |

`ARVTech.Shared` is a submodule of DataAccess. Do not change it from here.

## Commands

- Backend: `dotnet build TabFoot.sln`
- Frontend, in `src/TabFoot.Web`: `npm run build` and `npm test -- --watch=false`

## How to work

- Talk to the user in Portuguese.
- Do not change a file before the user approves what will be done.
- Make the smallest complete change and keep the existing behavior.
- If two instructions conflict, stop and report the conflict.
- In `submodules/ARVTech.DataAccess`, touch only files of TabFoot.
- `Competicao` is the approved model. When it differs from a rule, the rule wins: report
  the difference, and do not fix the model without being asked.
- To generate an entity, use the `entity-crud` skill.

## Rules for every layer

- Never write a secret, password, hash, token, connection string or personal data in
  code, scripts, logs, messages or responses.
- Secrets live in user-secrets or environment variables, never in `appsettings`. Do not
  read, list or print them. Ask the user to set them.
- This repository is public. Never describe in it a weakness of this or another system.
- C# is classic, with `this.`, business names in Portuguese and infrastructure in English.
- Validation and authorization are decided by the API. The frontend only helps the user.

## Git

- Commit and push only when asked.
- Order: DataAccess first, commit and push. Then TabFoot, with the updated submodule.