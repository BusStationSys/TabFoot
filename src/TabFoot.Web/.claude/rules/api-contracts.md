# API contracts

Source of truth: `docs/openapi.json`, published API documentation or confirmed
backend DTOs.

- Keep shared HTTP infrastructure in `core`.
- Keep feature requests in `<feature>/data-access` and contracts in
  `<feature>/models`.
- Never call `HttpClient` directly from a component.
- Build feature API services on the shared `ApiService`. It centralizes the URL and
  offers typed `get`, `post`, `put` and `delete`.
- The base URL lives in `API_CONFIG` (default `/api`). Never hardcode it elsewhere.
- `authInterceptor` adds the bearer token to API requests only.
  `api-error-interceptor` normalizes transport errors without logging payloads.
  `unauthorizedInterceptor` ends the session on a 401. Reuse them. Do not repeat their
  work in features.
- Confirm verb, route, payload and response codes before writing a service.
- Type requests and responses. Preserve confirmed API property names.
- Represent loading, success, empty, validation and error states.
- A read-only contract produces a read-only feature.

If the contract is missing, stop and ask.