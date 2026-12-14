# CoreUI Standards

CoreUI for Angular is the primary UI system.

- Reuse the CoreUI admin-template shell for public and restricted layouts.
- Prefer CoreUI header, sidebar, cards, forms, tables, pagination, alerts, modals,
  badges and navigation components.
- Use `@coreui/icons-angular` and `@coreui/icons` for icons.
- Keep CoreUI styles and TabFoot design tokens centralized.
- Limit custom SCSS to branding and feature-specific presentation not supplied by
  CoreUI.
- Preserve CoreUI keyboard, focus, responsive, contrast and ARIA behavior.
- Bootstrap utilities may complement CoreUI only when already approved.
- Do not introduce Material, PrimeNG or another competing UI framework without
  approval.

Do not build a duplicate component or layout when an adequate CoreUI component
already exists.
