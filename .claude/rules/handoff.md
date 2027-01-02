# Handoff between agents

Every agent receives and returns the same things, whoever calls it: a person, a skill or
an orchestrator.

## It receives

1. The path of the sheet, `docs/entities/<entity>.md`, with `Situação: aprovada`.
2. The report of the previous layer, when there is one.

An agent cannot talk to the user while it works. If the sheet is missing, not approved or
incomplete, or if a decision is needed, it changes nothing else and returns `BLOCKED` with
the questions. It never guesses a field, a rule or a permission.

## It returns

    STATUS: DONE | BLOCKED | FAILED
    LAYER: database | dataaccess | api | frontend | review
    ENTITY: <name>
    FILES: each file created, changed or deleted
    CHECKS: each command and its result
    NOT TESTED: what still depends on a person or a database
    QUESTIONS: what the user must answer, or "none"
    FOR THE NEXT LAYER: names, types, routes or codes it will need

- `DONE` needs every check of the layer to have run and passed. Otherwise use `FAILED`.
- Never report as tested what was not run.

## Limits

- An agent writes only in the folders of its layer.
- An agent does not commit, push, or run a script on a database.
