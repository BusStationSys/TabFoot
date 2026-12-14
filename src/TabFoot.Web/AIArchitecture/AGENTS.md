# TabFoot - Engineering Guidelines

## Project Context

TabFoot is a football table tournament management system.

The frontend is developed using Angular 22.

The backend uses ASP.NET Core Web API.

## Architecture

- Use feature-based organization.
- Prefer standalone components.
- Use Angular Signals where appropriate.
- Use dependency injection.
- Keep components focused on presentation and interaction.
- Keep HTTP communication inside services.
- Separate models, services, components and routes according to feature complexity.
- Reuse existing application components and shared resources.

## Angular Standards

- Follow the official Angular style guide.
- Prefer typed TypeScript.
- Prefer Angular Signal Forms for new forms.
- Use typed Reactive Forms only when Signal Forms do not support the requirement.
- Use non-template-driven forms for complex workflows.
- Use HttpClient for API communication.
- Use lazy loading for feature routes.
- Avoid unnecessary abstractions.
- Do not introduce additional dependencies without approval.

## Code Generation

When generating CRUD functionality:

1. Inspect existing features.
2. Identify existing architectural patterns.
3. Identify the corresponding API contract.
4. Reuse existing shared components.
5. Generate all required files.
6. Register routes when necessary.
7. Validate imports and dependencies.
8. Execute the Angular build.

## File Modification Rules

- Never overwrite existing files without explicit authorization.
- Never delete existing files without explicit authorization.
- Do not modify application-wide configuration unless necessary.
- Do not modify backend projects when executing frontend tasks.
- Preserve existing functionality.

## Validation

- Execute the appropriate build command.
- Execute relevant tests when available.
- Report generated files.
- Report modified files.
- Report validation errors.

## Communication

Always explain the proposed implementation before
making substantial architectural changes.

## Engineering Instructions

Before implementing any task, follow:

- .agents/config/agent-policy.md
- .agents/instructions/architecture.md
- .agents/instructions/coreui.md
- .agents/instructions/frontend-api-contracts.md
- .agents/instructions/naming-conventions.md
- .agents/instructions/security.md
- .agents/instructions/permissions.md
- .agents/instructions/testing.md
- .agents/instructions/definition-of-done.md

## Solution Responsibilities

- `src/TabFoot.Web` is an Angular 22 frontend.
- Frontend data access must exclusively use `TabFoot.Api` through HTTP/JSON.
- The frontend must never access SQL Server or any database directly.
- Connection strings, repositories, Unit of Work and database migrations belong exclusively to the backend.
- No frontend feature may bypass the WebAPI.
- The backend remains responsible for business authorization and validation.

## User Interface Standard

- Use CoreUI for Angular as the primary UI design system.
- Reuse the CoreUI admin template, layouts, navigation and components.
- Prefer CoreUI components over custom visual implementations.
- Follow CoreUI accessibility, responsiveness, spacing and theming conventions.
- Bootstrap utilities may complement CoreUI when already approved.
- New UI dependencies require explicit approval.
- CoreUI design tokens and styles should be centralized.

These documents define the mandatory engineering standards for all TabFoot AI agents.