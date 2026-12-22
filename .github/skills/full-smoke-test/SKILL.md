---
name: full-smoke-test
description: "Run the complete command-center and agent-fleet smoke matrix: health, hierarchy, API writes, lifecycle states, SSE, UI state colors, performance, persistence, documentation, and defect handoff."
argument-hint: "Run the full smoke test for the requested workflow or fleet change."
user-invocable: true
disable-model-invocation: false
---
# Full Smoke Test

Run all applicable checks. Do not call a partial API check a full smoke test.

Native macOS/Linux test execution is out of scope for smoke testing. Never include it as a required smoke criterion or block a smoke PASS because it was not run. Report it separately as out of scope; do not imply those platforms were validated.

## Required matrix

1. Health and startup: `/health`, root page, static asset load.
2. Fleet state: agent count, IDs, parent links, roles, current statuses.
3. Request lifecycle: working, processing, review, busy, blocked, stale, completed, idle.
4. API writes: request creation/update, messages, validation errors, unknown agent handling.
5. SSE: HTTP 200, `text/event-stream`, initial snapshot, subsequent event delivery.
6. UI: visible hierarchy, status filters, distinct dot colors, connector animation stops when no active work remains.
7. Performance: repeated state loads and write latency; report counts, average, min, max.
8. Persistence: event history and state after reload/restart when applicable.
9. Agent configuration: inspect changed agents, skills, instructions, prompts, and `Brain/wiki/` links.
10. Agent communication: verify assignments, recipient acknowledgments, returned results, and transport records across CEO/Secretary, Secretary/Research Analyst, Secretary/Documentation Analyst, Platform Manager/Development Manager, Development Manager/Lead Developer, Lead Developer/Senior Developer/developer team, and Test Specialist/development coordination paths. Application defects follow `Test Specialist -> coordinator -> Development Manager -> Lead Developer -> developer -> Lead Developer -> Test Specialist`, with Senior Developer between Lead Developer and Developer Agents 1-3 on both the assignment and return path. Direct Developer invocation is not required or permitted by the Test Specialist role.
11. Workflow handoffs: execute the ordered path `request -> research or decomposition -> implementation -> test -> documentation -> completion` with explicit owner, status, and returned result.
12. Handoff defects: application failures go through `development-manager` and `lead-developer` to the assigned developer, customization failures to `platform-manager`, and wiki failures to `documentation-analyst` through the coordinator; rerun failed checks after fixes.

For the already completed Issue #19 Windows CRLF/CSP defect only, apply the documented handoff exception in `.github/instructions/agent-fleet.instructions.md`. Verify the actual fix, Lead review and independent retest; do not infer a Senior Developer handoff or waive other matrix checks.

For the already completed Issue #25 smoke fix (taskId `issue-25-smoke-impl-20261205`) only, apply the one-time direct Lead Developer -> Developer Agent 1 -> Lead Developer handoff exception in `.github/instructions/agent-fleet.instructions.md`. Verify the actual fix, the real retrospective Senior Developer and Lead Developer technical reviews, and independent Test Specialist retest of the exact candidate SHA. Preserve the missing original Senior handoff as a historical gap; do not infer it occurred. The smoke-fix exception waives no other task, future routing, matrix check, CI, branch protection, required review, or PR/merge authorization.

For the four completed Issue #25 historical handoffs and the one reused task ID identified in the separate reporting exception in `.github/instructions/agent-fleet.instructions.md`, accept only the user-approved unverifiable terminal-event and task-ID gaps. Verify actual supported invocations, acknowledgments, and returned results; preserve the historical uncertainty and do not infer or fabricate events. No execution or result verification, other test, CI, review, authorization, security requirement, or future reporting is waived.

## Pass rules

- For release readiness, resolve the production branch from GitHub `default_branch` (accept only `master` or `main`), test the exact `develop` candidate and return explicit Test Specialist PASS/sign-off. Platform Manager must separately sign off that same candidate before the `develop` -> configured-branch release PR is raised. Changed candidates invalidate both sign-offs. Record the resolved branch, release PR, verified production-branch merge, new tag target and release notes when those separately authorized stages execute; a feature test pass alone is not release readiness.

- Report pass, fail, blocked, evidence, residual risk, and exact commands.
- Never invent results.
- Do not leave demo agents in active states. Complete them or mark them `stale`.
- Record communication and workflow evidence in the command-center event history.
- Nested invocation is not a host requirement. If a sender lacks an invocation tool, the assigning coordinator may relay its actual assignment and invoke the recipient using a supported tool. Preserve requestId/taskId, identify the original sender and invoking coordinator, obtain the recipient's acknowledgment and result, and return it to the sender. Report the path as coordinator-mediated, never as a direct or nested invocation. Messages alone, synthetic acknowledgments, and unexecuted assignments never pass this check.
- Verify Documentation Analyst logs the completed smoke-test task and links it from a MOC.
- A full test passes only when all required applicable checks pass.
- Test Specialist owns final signoff: include requestId, tested revision or file hashes, commands, matrix results, unresolved defects, evidence paths, and an explicit PASS, FAIL, or BLOCKED decision. Recheck documentation and the live current server before final signoff.
