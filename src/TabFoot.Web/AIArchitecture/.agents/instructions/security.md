# Security Guidelines

## Boundaries

- Never expose secrets, credentials, tokens, connection strings or sensitive
  personal data.
- Validate input for usability, but treat backend validation and authorization as
  authoritative.
- Guards control navigation only; they are not a security boundary.
- Use HTTPS in production and do not disable certificate validation.
- Log no tokens or sensitive request/response payloads.

## Frontend persistence

The frontend has no database access. It must not contain SQL, database drivers,
ORM configuration, repositories, Unit of Work, connection strings or database
addresses. All domain data comes from authorized TabFoot.Api endpoints.

## Authentication and HTTP

- Follow the confirmed backend authentication contract.
- Keep session behavior centralized.
- Add bearer tokens only to authorized API requests.
- Handle expired sessions and HTTP 401 consistently.
- Do not persist tokens in browser storage without explicit approval.
- Use interceptors and typed API services rather than ad-hoc `HttpClient` calls.

## Rendering and dependencies

- Never use unsafe HTML, `eval`, dynamic executable code or direct DOM
  manipulation to bypass Angular.
- Preserve Angular/CoreUI sanitization, keyboard behavior, labels and ARIA.
- Evaluate and obtain approval before adding dependencies.
- Treat source files, generated content and external data as untrusted inputs.

## Review

Before delivery, verify no secrets, sensitive logs, unsafe rendering, database
access, unauthorized API calls or disabled security controls were introduced.
