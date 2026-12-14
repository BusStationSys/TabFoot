# Naming Conventions

- Use English for code identifiers and filenames; Portuguese is allowed for UI
  copy when appropriate.
- Use descriptive PascalCase for types and service classes, camelCase for members,
  and kebab-case for files, folders and routes.
- Use the neighboring feature's established convention when it differs from a
  general example.
- Angular 22 concise filenames are preferred in this repository:
  `competition-list.ts`, `competition.ts`, `competitions.routes.ts`.
- Component classes do not require a `Component` suffix.
- Service classes must end with `Service`; API services should communicate their
  feature, for example `CompetitionApiService`.
- Do not prefix interfaces with `I`.
- Preserve confirmed API property names. Map only when explicitly required by a
  documented frontend convention.
- Prefer names such as `Competition` over generic names such as `Data`, `Item`,
  `Object` or `Manager`.

Validate filenames, exported names, route paths and API model names before delivery.
