---
name: angular-crud
description: Generate confirmed Angular CRUD operations following TabFoot frontend boundaries.
---

# Angular CRUD Skill

## Analyze

Inspect similar features, CoreUI layouts, shared components and the authorized
WebAPI contract. Never infer operations, endpoints or DTO properties. A read-only
contract must produce a read-only feature.

## Generate

Use:

```text
features/<feature>/
├── components/
├── pages/
├── models/
├── data-access/
└── <feature>.routes.ts
```

Create only required pages, models, typed HTTP services, state and routes. Use
CoreUI and represent loading, empty, validation, success and error states.

## Validate

Check imports, routes and templates, add focused tests, run the required commands
and report files, confirmed endpoints, results and limitations.