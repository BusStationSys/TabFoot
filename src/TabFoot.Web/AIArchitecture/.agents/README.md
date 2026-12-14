# TabFoot Agent Documentation

Read in this order:

1. `config/agent-policy.md`
2. `../AGENTS.md` in `AIArchitecture`
3. Other scoped `AGENTS.md`, when present
4. `instructions/`
5. The relevant `agents/` and `skills/`

Policies and shared instructions define common boundaries. Agent files define
roles. Skills define repeatable workflows. If rules conflict, apply the
precedence in `config/agent-policy.md` and report the conflict.

Frontend authorities:

- Architecture: `instructions/architecture.md`
- UI: `instructions/coreui.md`
- API: `instructions/frontend-api-contracts.md`
- Testing and completion: `instructions/testing.md` and
  `instructions/definition-of-done.md`
