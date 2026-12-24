# Testing

- Test components by visible behavior, including accessibility-relevant states. Do
  not test trivial internal details.
- Test services, interceptors and URL configuration with `HttpTestingController`.
- Keep at least one test for each central HTTP integration.
- Test guards, redirects and important lazy routes.
- Use isolated mocks. Do not require a live API or database.
- Report skipped or failing checks and their concrete cause.
