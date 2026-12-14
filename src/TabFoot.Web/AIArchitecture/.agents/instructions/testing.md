# Testing

## Coverage

- Test meaningful component behavior and accessibility-relevant states.
- Test services, interceptors and URL configuration with HTTP test controls.
- Test guards, redirects and important lazy routes.
- Use isolated mocks; do not require a live API or database.

## Commands

Run from `src/TabFoot.Web`:

```bash
npm test -- --watch=false
npm run build
```

Report skipped or failing checks and their concrete cause.