# Architecture

- Use feature folders, standalone components, strict TypeScript and `inject()`.
- Keep components focused on interaction and presentation.
- Use Signals for state, `computed()` for derived state and RxJS for asynchronous
  streams.
- Lazy-load features with `loadChildren()` or `loadComponent()`.
- Public routes use `PublicLayout`. Private routes use `MainLayout`.
- Use functional guards.
- Use Signal Forms for new forms. Use typed Reactive Forms only when Signal Forms
  cannot express the requirement. Do not use template-driven forms for complex
  workflows.
- Avoid abstractions without a current repeated requirement.

```text
src/app/
├── core/          config, guards, interceptors, services
├── shared/        components, directives, pipes
├── layout/        CoreUI public and restricted shells
├── features/
│   └── <feature>/
│       ├── components/
│       ├── pages/
│       ├── models/
│       ├── data-access/
│       └── <feature>.routes.ts
└── app.routes.ts
```

- `core`: singleton infrastructure and cross-application configuration.
- `shared`: domain-agnostic UI and utilities.
- `features`: one business capability each. A feature must not import another
  feature's internals.
- Do not duplicate CoreUI layout or navigation in features.
