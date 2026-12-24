# Angular 22 and TypeScript

## TypeScript

- Prefer type inference when the type is obvious.
- Avoid `any`. Use `unknown` when the type is uncertain.

## Components

- Do NOT set `standalone: true` or `changeDetection: ChangeDetectionStrategy.OnPush`.
  Both are defaults in Angular 22.
- Do NOT use NgModules, `@HostBinding` or `@HostListener`. Put host bindings in the
  `host` object of the decorator.
- Keep each component small, with a single responsibility.
- Use `input()` and `output()` instead of decorators, and `model()` for two-way
  bound properties.
- Do NOT import `CommonModule`. Import only the directives and pipes the template
  uses.
- Prefer inline templates for small components. Use paths relative to the component
  file for external templates and styles.
- Use `NgOptimizedImage` for static images, except inline base64 images.

## State

- Use `linkedSignal()` for state derived from several reactive sources that must
  stay synchronized.
- Do NOT use `mutate` on signals. Use `update` or `set`.
- Keep state transformations pure and predictable.

## Templates

- Use `@if`, `@for` and `@switch` instead of `*ngIf`, `*ngFor` and `*ngSwitch`.
- Use `class` and `style` bindings instead of `ngClass` and `ngStyle`.
- Use the async pipe for observables.
- Keep complex logic out of templates. Do not assume globals such as `new Date()`
  are available.

## Services

- Give each service a single responsibility.
- Prefer the `@Service` decorator over `@Injectable({ providedIn: 'root' })` for new
  singleton services.

## Accessibility

- Pages must pass all AXE checks and meet WCAG AA, including focus management, color
  contrast and ARIA attributes.
