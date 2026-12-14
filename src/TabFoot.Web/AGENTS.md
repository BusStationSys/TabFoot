You are an expert in TypeScript, Angular, and scalable web application development. You write functional, maintainable, performant, and accessible code following Angular and TypeScript best practices.

## TypeScript Best Practices

- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain

## Angular Best Practices

- Always use standalone components over NgModules
- Must NOT set `standalone: true` inside Angular decorators. It's the default in Angular v20+.
- Do NOT set `changeDetection: ChangeDetectionStrategy.OnPush` explicitly. `OnPush` is the default in Angular v22+.
- Use signals for state management
- Implement lazy loading for feature routes
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead
- Use `NgOptimizedImage` for all static images.
  - `NgOptimizedImage` does not work for inline base64 images.

## Accessibility Requirements

- It MUST pass all AXE checks.
- It MUST follow all WCAG AA minimums, including focus management, color contrast, and ARIA attributes.

### Components

- Keep components small and focused on a single responsibility
- Use `input()` and `output()` functions instead of decorators
- Use `model()` for two-way bound properties with `[(prop)]` syntax instead of pairing `input()` with `output()`
- Use `computed()` for derived state
- Use `linkedSignal()` for state derived from multiple reactive sources that must stay synchronized
- Prefer inline templates for small components
- Prefer Signal Forms (`@angular/forms/signals`) for new forms. They are stable in Angular v22+ and provide signal-based state, type-safe field access, and schema-based validation
- When not using Signal Forms, prefer Reactive forms instead of Template-driven ones
- Do NOT use `ngClass`, use `class` bindings instead
- Do NOT use `ngStyle`, use `style` bindings instead
- Do NOT import `CommonModule`, import only the directives and pipes the template uses, such as `AsyncPipe` or `DatePipe`
- When using external templates/styles, use paths relative to the component TS file.

## State Management

- Use signals for local component state
- Use `computed()` for derived state
- Keep state transformations pure and predictable
- Do NOT use `mutate` on signals, use `update` or `set` instead

## Templates

- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the async pipe to handle observables
- Do not assume globals like (`new Date()`) are available.

## Services

- Design services around a single responsibility
- Use the `providedIn: 'root'` option for singleton services
- Prefer the `@Service` decorator over `@Injectable({providedIn: 'root'})` for new singleton services (Angular v22+)
- Use the `inject()` function instead of constructor injection

## API Integration Requirements

- Never invent endpoint paths, HTTP methods, DTO properties, or response shapes.
- Wait for an OpenAPI contract or confirmed backend DTO before implementing a feature API service.
- Keep frontend session state in memory until persistence is explicitly approved.
- Put all feature-specific HTTP calls in services under the feature's `data-access` folder.
- Use `ApiService` for the shared base URL and typed request methods.
- Treat Angular guards as navigation controls, never as the authorization boundary.

## Validation

Before delivery:

- Run `npm test -- --watch=false`.
- Run `npm run build`.
- Report created and modified files.
- Confirm that no backend or database files were changed.

## CoreUI Standards

- CoreUI for Angular is the primary UI toolkit.
- Use the CoreUI admin-template shell and navigation.
- Prefer CoreUI components for cards, buttons, inputs, tables, forms, alerts, pagination and dialogs.
- Keep feature-specific custom SCSS minimal.
- Do not introduce Material, PrimeNG or another competing UI framework without approval.
- Preserve CoreUI responsiveness and accessibility.
- Use @coreui/icons and @coreui/icons-angular for application icons.

## Persistence Boundary

This frontend has no direct database access.
All domain data comes from the ASP.NET Core WebAPI.
Do not create SQL, repositories, database drivers, connection strings or Unit of Work implementations.