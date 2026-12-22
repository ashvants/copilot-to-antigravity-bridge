---
title: "Superpowers skill routing smoke run - 2026-11-09"
type: workflow-run
source_paths:
  - ".github/copilot-instructions.md"
  - ".github/prompts/full-smoke-test.prompt.md"
  - ".github/skills/full-smoke-test/SKILL.md"
  - ".github/skills/code-develop-loop/scripts/Send-LoopReport.ps1"
  - ".github/instructions/agent-fleet.instructions.md"
  - "agent-events.json"
related:
  - "[[Workflows]]"
  - "[[Fleet Coordination]]"
status: blocked
created: 2026-11-09
updated: 2026-11-09
requestId: superpowers-skill-routing-20261109
taskId: superpowers-routing-smoke-record
---

# Superpowers skill routing smoke — 2026-11-09

## Scope and routing decision

- Coordinator: Platform Manager. Documentation Analyst owns this wiki-only record; assignment: `agent-events.json`, event `decd0a15-ad6c-4e56-a96e-7216e56e0011`. Ownership acknowledgment used requestId `superpowers-skill-routing-20261109` and taskId `superpowers-routing-smoke-record`; live prompt/request POSTs were accepted, with no receipt IDs returned.
- Input change: `.github/copilot-instructions.md`. Route skills by role and current phase; existing workspace roles, constraints, and gates take precedence. No default Superpowers skills for CEO, Secretary, Research Analyst, Documentation Analyst, or Development Manager. Specialized authoring/debugging/planning/testing triggers apply only to named roles and matching tasks. Brainstorming is opt-in; do not invoke `using-superpowers` as wrapper. These are instructions, not automatic execution or approval.
- Routing rationale: avoid unrelated skills and mandatory ceremony while retaining existing fleet and approval boundaries. The Test Specialist was assigned independent smoke task `superpowers-routing-smoke`; actual acknowledgment is event `7bcb4a64-affc-4976-9642-7ff2c29d4c66`.

## Tester evidence and verdict

Test Specialist returned **BLOCKED**, not full PASS: **8 PASS / 1 FAIL / 4 BLOCKED**. These counts apply to the original tested bytes described below; the matrix was not rerun after the subsequent route-only clarification. Return: `agent-events.json`, event `0fe19454-9c9a-463d-b36e-5f52d313014a`; helper finding: event `8439f22c-df48-4ffe-8abf-02d96461a161`.

| Result | Evidence |
| --- | --- |
| 8 PASS | Smoke criteria 1–8: health/startup and pages; fleet IDs/roles/parents; lifecycle states; API writes and validation; SSE; Playwright UI/filter/status colors/terminal animation; repeated-read/write performance; isolated-server restart and persistence. Tester reported live read checks plus isolated runtime on port 43179. |
| 1 FAIL | Test-procedure mismatch, not a product defect: the probe supplied this non-Code-Develop-Loop requestId to `.github/skills/code-develop-loop/scripts/Send-LoopReport.ps1`, a helper explicitly scoped to Code Develop Loop and typed to accept GUIDs. Platform Manager assessed that constraint as misapplied here; no helper change, owner acknowledgment, fix, or retest is required for this task. The assigned requestId was accepted through direct API fallback. |
| 4 BLOCKED (at Tester return) | Criterion 9: smoke record/MOC was missing at test time; this record and its Workflows MOC link now resolve that documentation gap. Tester did not rerun or recheck criterion 9. External Superpowers registry remains inaccessible. Criterion 10: actual agent recipient paths lacked a supported invocation tool. Criterion 11: ordered research/implementation/test/documentation handoffs were not executed. Criterion 12 was blocked only because the out-of-scope helper probe lacked owner acknowledgment/fix/retest; this is not a current product or workflow blocker. |

Tester reported no npm test run; no package/browser installation; no commit contains the routing edit. All pre-existing dirty and untracked paths were preserved. No synthetic agent acknowledgments or workflow execution were claimed.

## Tested bytes and boundaries

- Original full-smoke target: dirty working-tree bytes of `.github/copilot-instructions.md`, **5,704 bytes**, SHA-256 `1114d9c2a7533940fe6ae71f0c3a18b1a4ad4a99aea2c089a862b5a86f2226e6`, as returned by the Test Specialist. This fingerprint describes the original matrix only.
- Final file after a subsequent route-only clarification: **5,835 bytes**, SHA-256 `7e132ded60d3a061bae8fee5c13c677bf8f697cd7038330e4d872e81940b8f63`. The clarification says generic parallel dispatch applies only when no registered fleet route fits, and separate code review applies only when normal Lead/Senior review is insufficient. The requester reports targeted local configuration assertions and `git diff --check` passed; Documentation Analyst independently rechecked the final byte count/hash and ran `git diff --check`. No second runtime/full-smoke run occurred, so the historical matrix does not certify the final delta.
- Branch: `feature/3-agent-promotion-fleet-expansion`. HEAD `b56e54c35d52dc4a268a826bb3fd5cf50141bb7c` is metadata only; it is not the tested routing change. There is no immutable tested commit, but exact-SHA acceptance is not a requirement for this non-Code-Develop-Loop documentation/instructions task.
- The routing change edited instructions only; no application/runtime source edit or publication was performed. Smoke runtime checks do not constitute full workflow acceptance, release sign-off, or publication approval.
- Current parent blockers: supported actual recipient invocation and ordered handoffs were not demonstrated; external Superpowers registry access remains unavailable. Criterion 9 documentation has been added after the Tester return but Tester did not recheck it. Criterion 12's helper follow-up and exact-SHA acceptance are not blockers for this task. The final route-only delta received targeted configuration/diff checks, not a second runtime/full-smoke run. Historical Tester verdict remains **BLOCKED**, not full PASS.

## Documentation task validation

- Changed only this run record and `Brain/wiki/index/Workflows.md`; preserved all other dirty/untracked paths.
- `git diff --check` passed. Wiki links target the new record and existing `[[Workflows]]` / `[[Fleet Coordination]]` pages.
- No application tests or smoke rerun were performed by Documentation Analyst.
