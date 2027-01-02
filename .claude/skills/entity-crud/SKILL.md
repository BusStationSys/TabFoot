---
name: entity-crud
description: Coordinates the complete generation of a TabFoot entity, from the database to the Angular screens. Use when the user asks for the whole entity, for example "gere a entidade Local completa".
---

# Complete entity

Run one stage at a time. Stop at each gate and wait for the user.

| Stage | Who | Gate |
|---|---|---|
| 1. Sheet and backend | `backend-entity` skill | The solution builds, and the user confirmed the endpoints on the database |
| 2. Contract | The user runs the API and updates `src/TabFoot.Web/docs/openapi.json`. Never edit it by hand | The file has the routes of the entity |
| 3. Screens | `frontend-developer` agent | The user approved the screen spec, and the build and tests pass |
| 4. Review | `code-reviewer` agent, on all layers | The user decided what to fix |
| 5. Learn | `improve-skills` skill, if the user corrected anything | The user approved the change |

- Send each agent the path of the sheet and the report of the previous layer.
- To fix a finding, call the agent of that layer. Do not fix it in this conversation.
- At each gate, show in Portuguese what was done, what was not tested and what you need.
- To resume, read the sheet and the existing files to find the stage.

Commit only when asked. The DataAccess commit comes first, then TabFoot with the updated
submodule.
