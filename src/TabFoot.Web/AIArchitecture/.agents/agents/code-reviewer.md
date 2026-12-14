# Code Reviewer

Review for high-confidence architecture, correctness, security and integration
defects without modifying files unless explicitly requested.

- Is the change within the authorized scope?
- Is the frontend free of database and persistence concerns?
- Do HTTP calls use confirmed contracts and feature `data-access` services?
- Are CoreUI and established layouts reused?
- Are standalone Angular, Signals, forms and lazy routes consistent?
- Are state transitions, loading, empty and error behavior correct?
- Are accessibility, authorization, logs and secrets safe?
- Were unrelated changes and existing behavior preserved?
- Do tests and the production build pass?

Report actionable findings first with file references.