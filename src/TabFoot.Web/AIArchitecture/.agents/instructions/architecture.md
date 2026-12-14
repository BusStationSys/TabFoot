# Architecture Guidelines

## Solution boundaries

- `TabFoot.Web`: Angular 22 frontend.
- `TabFoot.Api`: ASP.NET Core HTTP/JSON backend and authoritative business rules.
- SQL Server, repositories, Unit of Work and migrations belong only to backend.
- The frontend never accesses a database directly or bypasses the WebAPI.

## Angular architecture

- Use feature folders, standalone components, strict TypeScript and dependency
  injection with `inject()`.
- Keep components focused on interaction and presentation.
- Place HTTP communication in feature `data-access` services.
- Use Signals for state, `computed()` for derived state and RxJS for asynchronous
  streams.
- Lazy-load independent features.
- Use Signal Forms for new forms. Use typed Reactive Forms only when Signal Forms
  cannot express the requirement. Do not use template-driven forms for complex
  workflows.

```text
app/
├── core/
│   ├── config/
│   ├── guards/
│   ├── interceptors/
│   └── services/
├── shared/
│   ├── components/
│   ├── directives/
│   └── pipes/
├── layout/
├── features/
│   └── <feature>/
│       ├── components/
│       ├── pages/
│       ├── models/
│       ├── data-access/
│       └── <feature>.routes.ts
└── app.routes.ts
```

## Layer rules

- `core`: singleton infrastructure and cross-application configuration.
- `shared`: domain-agnostic UI and utilities.
- `layout`: CoreUI public and restricted shells.
- `features`: one business capability; features must not import another feature's
  internals.

Do not duplicate CoreUI layout or navigation in features.

## Integration

Use only endpoints and DTOs confirmed by OpenAPI, published API documentation or
an authorized backend review. When a contract is unavailable, develop only
contract-independent infrastructure and isolated visual states. See
`frontend-api-contracts.md`.

## Change control

Approval is required before changing global infrastructure, authentication,
state strategy, dependencies, routing conventions or unrelated features. Avoid
abstractions without a current repeated requirement.
