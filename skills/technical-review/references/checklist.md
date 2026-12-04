# Technical review checklist

- Which release, exact commit and files were inspected?
- Which claims have actual tests and which are only proposed?
- Does deterministic software handle verifiable operations before invoking the model?
- Do project membership and assistant Knowledge permissions remain isolated?
- Do imported text and model-generated instructions remain untrusted?
- Are cancellation, budgets, retry/idempotency and failure behavior specified?
- Is data persisted, redacted, exported and deleted correctly?
- What actual validation and environment limitations remain?
