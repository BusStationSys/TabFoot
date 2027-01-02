---
name: improve-skills
description: Turns a correction made by the user into a lasting rule of the generator. Use after the user corrects generated code, or asks to improve, review or create a skill, for example "não deixe esse erro se repetir".
---

# Improve the generator

## 1. Decide

1. Would the correction apply to other entities? If not, fix the code and stop.
2. Does a rule already cover it? Then it was unclear: rewrite it, do not add another.
3. Is the model itself wrong? Fix the model first, or the error will be copied again.

## 2. Choose the place

- One layer of the backend: `database.md`, `dataaccess.md` or `api.md` in `.claude/rules/`.
- What an agent reads, writes or checks: `.claude/agents/<agent>.md`.
- What agents send to each other: `.claude/rules/handoff.md`.
- Order of the stages: the `entity-crud` skill.
- Every screen: `src/TabFoot.Web/.claude/rules/`.
- One screen: `src/TabFoot.Web/docs/screens/<feature>.md`.
- Anything a build, test or linter can check: prefer the check to a written rule.

## 3. Propose

Show the correction, the file, and the line before and after. Wait for approval. Never
weaken a security rule to make generated code pass.

## 4. Prove

On the next entity, report whether the corrected error came back.

## New skill

Create one only after the same task was done by hand twice. Use this skeleton:

    ---
    name: <verb-or-layer-in-english>
    description: <what it does>. Use when <how the user asks, with an example in Portuguese>.
    ---

    # <Title>
    ## 1. Understand   what to read and what to ask
    ## 2. Propose      files and doubts, then wait for approval
    ## 3. Generate     steps in order, and the approved model to copy
    ## 4. Rules        only what the model does not show
    ## 5. Validate     commands to run and what to report
