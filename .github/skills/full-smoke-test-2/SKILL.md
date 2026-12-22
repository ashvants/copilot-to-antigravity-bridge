---
name: full-smoke-test-2
description: Run the complete smoke-test matrix for the Agent Command Center and current agent-fleet changes.
disable-model-invocation: true
argument-hint: "State the workflow or files changed."
---
Run `.github/skills/full-smoke-test/SKILL.md`.

Input scope: {{input}}

Return:
- Scope and files checked.
- Pass, fail, and blocked counts.
- Exact commands and evidence.
- Defects assigned to `developer`.
- Fixes verified.
- Final lifecycle state for every test request.
- Residual risk.
