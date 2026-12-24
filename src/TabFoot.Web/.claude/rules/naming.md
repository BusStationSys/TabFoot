# Naming

These rules take priority over the official Angular style guide.

- Use English for code identifiers and filenames. Portuguese is allowed for UI
  copy.
- Use PascalCase for types and service classes, camelCase for members, and
  kebab-case for files, folders and routes.
- Use concise filenames: `competition-list.ts`, `competition.ts`,
  `competitions.routes.ts`.
- Component classes do not need a `Component` suffix.
- Service classes end with `Service`. API services name their feature, for example
  `CompetitionApiService`.
- Do not prefix interfaces with `I`.
- Prefer names such as `Competition` over `Data`, `Item`, `Object` or `Manager`.
- When a neighboring feature already follows another convention, follow it.
