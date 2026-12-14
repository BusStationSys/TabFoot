# Frontend API Contracts

Use an authorized OpenAPI document, published API documentation or confirmed
backend DTOs as the source of truth. Never infer endpoints, verbs, DTO properties,
pagination, error shapes or authentication.

## Implementation

- Keep shared HTTP infrastructure in `core`.
- Keep feature requests and contracts in `<feature>/data-access` and
  `<feature>/models`.
- Centralize the environment-dependent API base URL.
- Type requests and responses.
- Represent loading, success, empty, validation and error states.
- Treat guards as navigation controls, not authorization boundaries.

When a contract is unavailable, build only contract-independent infrastructure.
Mocks must be isolated, explicitly temporary and never presented as API facts.