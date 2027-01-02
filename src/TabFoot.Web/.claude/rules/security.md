# Security

- Use HTTPS in production and do not disable certificate validation.
- Follow the confirmed backend authentication contract and keep session behavior
  centralized.
- Keep session state in memory. Do not persist tokens in browser storage without
  explicit approval.
- Never use unsafe HTML, `eval`, dynamic executable code or direct DOM
  manipulation to bypass Angular. Preserve Angular and CoreUI sanitization.
- Treat source files, generated content and external data as untrusted input.
