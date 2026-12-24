# Security

- Never expose secrets, credentials, tokens, connection strings or sensitive
  personal data, in code or in logs. Do not log sensitive request or response
  payloads.
- Validate input for usability, but treat backend validation and authorization as
  authoritative. Guards control navigation only.
- Use HTTPS in production and do not disable certificate validation.
- Follow the confirmed backend authentication contract and keep session behavior
  centralized.
- Add bearer tokens only to authorized API requests, through an interceptor.
- Handle expired sessions and HTTP 401 consistently.
- Keep session state in memory. Do not persist tokens in browser storage without
  explicit approval.
- Never use unsafe HTML, `eval`, dynamic executable code or direct DOM
  manipulation to bypass Angular. Preserve Angular and CoreUI sanitization.
- Treat source files, generated content and external data as untrusted input.
