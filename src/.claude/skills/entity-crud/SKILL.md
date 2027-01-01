---
name: entity-crud
description: Coordinates the complete generation of a TabFoot entity, from the database to the Angular screens. Use when the user asks for the whole entity, for example "gere a entidade Local completa".
---

# Complete entity

Run one stage at a time. Stop at each gate and wait for the user.

1. **Backend:** follow the `backend-entity` skill.
   Gate: the solution builds and the user confirmed the endpoints on the database.
2. **Contract:** ask the user to run the API and update
   `src/TabFoot.Web/docs/openapi.json`. Never edit this file by hand.
   Gate: the file has the routes of the new entity.
3. **Screens:** read `src/TabFoot.Web/AGENTS.md`, then follow
   `src/TabFoot.Web/.claude/skills/angular-crud/SKILL.md`.
   Gate: the frontend build and tests pass.
4. **Review:** check the frontend changes against
   `src/TabFoot.Web/.claude/agents/code-reviewer.md`, and the backend changes against the
   rules of `backend-entity`. Report the findings before fixing them.
5. **Learn:** if the user corrected anything, follow the `improve-skills` skill.

Commit only when asked. The DataAccess commit comes first, then TabFoot with the
updated submodule.
