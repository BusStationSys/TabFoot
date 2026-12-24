# CoreUI

CoreUI for Angular is the primary UI system.

- Build the public and restricted shells with CoreUI components, following
  `layout.md`.
- Prefer CoreUI header, sidebar, cards, forms, tables, pagination, alerts, modals,
  badges and navigation components. Do not build a duplicate when an adequate
  CoreUI component exists.
- Use `@coreui/icons-angular` and `@coreui/icons` for icons.
- Keep CoreUI styles and TabFoot design tokens centralized.
- Limit custom SCSS to branding and feature-specific presentation not supplied by
  CoreUI.
- Preserve CoreUI keyboard, focus, responsive, contrast and ARIA behavior.
- Bootstrap utilities may complement CoreUI only when already approved.
- Do not introduce Material, PrimeNG or another competing UI framework without
  approval.

## Buttons

Use the CoreUI `cButton` directive (`ButtonDirective`), not the bare `btn` classes. Do
not install or import Bootstrap: CoreUI already includes its styles.

| Action | Attributes |
|---|---|
| Salvar, "Nova competição", main action | `cButton color="primary"` |
| Cancelar, secondary action | `cButton color="secondary" variant="outline"` |
| Excluir, on the page | `cButton color="danger" variant="outline"` |
| Excluir, inside the confirmation | `cButton color="danger"` |
| Icon in a grid row | `cButton color="secondary" variant="ghost"` with `aria-label` |

- Always set `type`: `submit` for "Salvar" and `button` for the others.
- An action that only navigates is a link: `<a cButton routerLink="...">`.
- Color, height and radius come from the theme. Never style a button in a component.
