---
name: "Full Smoke Test"
description: "Independently validate the complete Command Center smoke matrix and return evidence-backed tester signoff."
argument-hint: "Provide requestId, changed files, acceptance criteria, and runtime URL."
agent: "test-specialist"
---

Run the [full smoke matrix](../skills/full-smoke-test/SKILL.md) using the [fleet contract](../instructions/agent-fleet.instructions.md).

Use isolated data for writes and restart tests. Verify the live current server without replacing unrelated requests. Include real direct or attributed coordinator-mediated recipient execution, not messages alone. Return commands, matrix results, revision or file hashes, evidence paths, open defects, and an explicit PASS, FAIL, or BLOCKED signoff. Missing required evidence prevents PASS.

For Code Develop Loop acceptance, follow [the exact-SHA verdict contract](../skills/code-develop-loop/SKILL.md), including explicitly local-only mode. Use the loop reporting helper on Windows.
