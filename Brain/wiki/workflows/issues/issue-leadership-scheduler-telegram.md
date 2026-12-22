---
title: "Deferred prerequisites for autonomous leadership scheduling and Telegram delivery"
type: issue-specification
status: deferred-backlog-specification; GitHub issue open
github_issue: 33
source_paths:
  - "Brain/Requirements/leadership/STOIQ_Leadership_Accountability_Framework.md"
  - "Brain/Requirements/leadership/GitHub_Copilot_Agent_Implementation_Prompt.txt"
  - "Brain/Requirements/leadership/CAVEMAN COMMUNICATION PROTOCOL,txt"
  - ".github/instructions/agent-fleet.instructions.md"
  - "Brain/wiki/workflows/Telegram Decision Workflow.md"
  - ".github/skills/code-develop-loop/references/issue-specification.md"
related:
  - "[[Workflows]]"
  - "[[workflows/issues/issue-leadership-accountability|Leadership accountability and verified handoffs]]"
  - "[[workflows/loops/leadership-accountability-20261206|Leadership accountability run record — 2026-12-06]]"
created: 2026-12-06
updated: 2026-12-06
---

# Deferred prerequisites for autonomous leadership scheduling and Telegram delivery

## Current disposition — 2026-12-06

[#33](https://github.com/ictnet-solutions/stoiq/issues/33) is OPEN and deferred, with labels `documentation`, `enhancement`, `feature`. Lead Developer updated and reread its body, as supplied; this task independently reread it. Its body records `github_issue: 33`, deferred status, and no branch or code in this delivery. No #33 workspace, implementation or live Telegram is authorized by the #32 work. No project board was inspected or modified. [[workflows/loops/leadership-accountability-20261206|Run record]] distinguishes current evidence from the earlier body conflict below.

## Title, type and labels

- **Title:** Define and gate autonomous leadership scheduling, timed dispatch, and live Telegram CEO delivery
- **Type:** Deferred feature / enhancement; documentation is required.
- **GitHub issue:** [#33 — Define and gate autonomous leadership scheduling, timed dispatch, and live Telegram CEO delivery](https://github.com/ictnet-solutions/stoiq/issues/33); state **OPEN**.
- **Existing GitHub labels (verified):** `documentation`, `enhancement`, `feature`.
- **Request / run / research / decision:** `c5b257c8-82dd-423b-86a9-9d79c849a513`; `leadership-accountability-20261206`; Research Analyst revision 1; Platform Manager approved a narrower first phase and deferred these capabilities at user direction.
- **Task IDs / owners:** `leadership-framework-documentation-specs` — Documentation Analyst; research `leadership-framework-research` — Research Analyst; `leadership-framework-resume` — Platform Manager.
- This is a **deferred backlog specification tracked by open issue #33**, not approval for scheduler implementation, live integration, project-board status change, or message delivery.

## Historical GitHub verification and duplicate search — earlier task, 2026-12-06

Read-only verification ran on 2026-12-06:

```powershell
gh auth status
gh issue view 32 --repo ictnet-solutions/stoiq --json number,title,url,state,labels,body
gh issue view 33 --repo ictnet-solutions/stoiq --json number,title,url,state,labels,body
```

The authenticated issue view returned #33 **OPEN**, title and URL above, labels `documentation`, `enhancement`, `feature`. It returned #32 **OPEN**, title **Leadership accountability and verified handoffs for registered roles**, URL `https://github.com/ictnet-solutions/stoiq/issues/32`, with the same three labels.

At verification time, each GitHub body exactly matched the corresponding local Markdown content after removing YAML frontmatter and normalizing CRLF to LF. The retrieved #33 body still says the specification is not an authorized issue creation / not published as an issue. This page records the observed conflict; no GitHub body edit is claimed or made here.

Native open/closed issue searches (limit 100) ran exactly as follows:

| Command search | Open results | Closed results |
| --- | --- | --- |
| `gh issue list --repo ictnet-solutions/stoiq --state open --search "scheduler Telegram leadership" --limit 100 --json number,title,state,url,labels` | #33 and #32; no other results | — |
| `gh issue list --repo ictnet-solutions/stoiq --state closed --search "scheduler Telegram leadership" --limit 100 --json number,title,state,url,labels` | — | 0 issues |
| `gh issue list --repo ictnet-solutions/stoiq --state open --search "autonomous scheduler Telegram" --limit 100 --json number,title,state,url,labels` | #33 and #32; no other results | — |
| `gh issue list --repo ictnet-solutions/stoiq --state closed --search "autonomous scheduler Telegram" --limit 100 --json number,title,state,url,labels` | — | 0 issues |

These are GitHub native issue-search results, not local wiki search. The matching open issues are #32 and #33; no additional matching issue was returned. A future Lead Developer search may broaden the terms before branch work.

Cross-check for the accountability issue used `gh issue list --repo ictnet-solutions/stoiq --state open --search "leadership accountability" --limit 100 --json number,title,state,url,labels` (open: #32 then #33; no other results) and the same command with `--state closed` (0 issues).

## Summary, background and deferred scope

Create a future gated scope for autonomous timed follow-up/dispatch and live Telegram CEO delivery only after the listed product, security, authority and runtime prerequisites have been met and reviewed. Current research found a stale-state detector and Telegram decision-related transport, but did not verify an autonomous scheduler/owner invocation, enabled Telegram credentials, an approved CEO recipient, or an authorized generic exception-notification workflow. Existing Telegram decision flow is human-bounded; it is not proof of live CEO alert capability.

**Deferred now:** timed scheduling and autonomous dispatch; live Telegram sending; credential/configuration changes; external notification setup; unattended retries. The current accountability issue must not imply these features exist. User direction explicitly defers them to separate backlog work. Do not change any project-board field or status by creating this specification or later an issue.

## Acceptance criteria for any future implementation

- [ ] **AC-01 — Approved authority:** Before enabling code or configuration, record named approval for the timing/escalation policy, eligible exception classes, authorized invocation actions, CEO notification authority, and operational owner. Approval cannot be inferred from this backlog page.
- [ ] **AC-02 — Scheduler prerequisites:** Identify an actual supported scheduler/runtime, durable task and timer state, clock/time-zone/business-hours policy, restart/recovery behavior, access controls, operational monitoring, and an owner-approved pause/kill switch. Demonstrate that no timer runs before explicit enablement.
- [ ] **AC-03 — Invocation and handoff:** Define a supported agent invocation mechanism and require same-requestId/taskId recipient acknowledgment, accepted ownership, start, progress, and verified completion. Prove that notifications and retry events do not themselves invoke or start an agent.
- [ ] **AC-04 — Privacy and least privilege:** Obtain a reviewed data-flow/threat model; define secret and personal-data redaction, minimum event/message payload, access controls, credential storage/rotation, approved destination allowlist, and audit retention. Tests must show sensitive fields are not sent or logged.
- [ ] **AC-05 — Idempotency and duplicate safety:** Specify a stable idempotency key and durable deduplication/outbox behavior per task, threshold, recipient and channel. Repeated timer delivery, process restart, redelivery and ambiguous acknowledgment must not create duplicate dispatch or alert. No blind resend on uncertain delivery.
- [ ] **AC-06 — Failure handling:** Test scheduler outage/restart, unavailable invocation target, Telegram timeout/4xx/5xx, rate limit, invalid/revoked credential, malformed recipient, duplicate event, and partial success. Every failure remains visible with owner, retry/backoff policy, terminal/manual recovery action and no false “delivered” state.
- [ ] **AC-07 — CEO exception policy:** Suppress routine delivery; route only approved exception classes; use the approved concise `TYPE | IMPACT | ACTION` content; require human decision for restricted classes. Demonstrate allow and deny cases, destination allowlisting, throttling and escalation fallback.
- [ ] **AC-08 — Security and operational approval:** Platform Manager and security owner review deployment/configuration and rollback; CEO or authorized decision-maker approves business/notification policy where required. Independent tests cover authorization boundaries and a Test Specialist signs off the exact candidate SHA.
- [ ] **AC-09 — Documentation and rollback:** Publish architecture/data-flow, configuration and secret-management requirements, runbook, failure/recovery procedures, privacy notice/retention, test evidence, operator disablement and rollback. Validate all docs and links before any live enablement.
- [ ] **AC-10 — No silent activation:** Default remains disabled. Tests prove missing approval, recipient, credentials, scheduler, dedupe store, policy, or health checks fail closed and produce no dispatch or send.

## Technical approach

1. Research the supported scheduler and invocation options; document guarantees and failure behavior before selecting a design.
2. Obtain explicit Platform Manager and appropriate human/business approval for timer thresholds, escalation authority, CEO exception policy, recipients and operational ownership.
3. Design a durable state machine with request/task identity, owner acceptance, timer generation/version, idempotency keys, deduplication, audit events and manual recovery.
4. Define Telegram transport configuration as a separate least-privilege capability: approved destination allowlist, managed credentials, rotation/revocation, rate limits, secure failure handling and no credential exposure in wiki/events.
5. Add deterministic clock, restart, duplicate, retry, failure and privacy tests before enabling any schedule or live send. Use synthetic destinations/credentials in tests; no production Telegram calls as test setup.
6. Require explicit feature-flag/configuration enablement and an operational kill switch. Maintain manual follow-up as rollback path.

**Dependencies:** supported scheduler and persistence; authorized invocation API and recipient acknowledgment; approved timer and escalation policy; secure credential/recipient management; Telegram delivery/receipt semantics; idempotency and retry design; audit/retention policy; operational monitoring; security review; business approval; independent exact-SHA test.

## Dependencies and test plan

| Area | Required validation | Expected evidence |
| --- | --- | --- |
| Scheduling | Deterministic clock tests at each approved threshold, boundaries, restart, clock skew and disabled state | Exactly one expected transition/action per idempotency key; no action while disabled |
| Dispatch | Mocked/sandboxed supported invocation; no direct bypass of assignment/ack flow | Delivery receipt distinct from agent acknowledgment/start/progress |
| Telegram | Synthetic transport tests for allowlisted and denied recipients, timeout, rate limit, revoked/invalid credentials, partial/ambiguous delivery | No live CEO message; no secret/PI leakage; failure visible and safe |
| Idempotency | Duplicate events, retry/restart races, concurrent workers, ambiguous transport response | No duplicate dispatch/send; durable dedupe evidence |
| Policy/security | Role authorization, exception allow/deny, routine suppression, redaction and audit review | Reviewed matrix, independent test output and security sign-off |
| Repository | All targeted tests plus every repository-mandated validation and the full smoke matrix required for fleet/workflow changes | Exact commands, results, environment and candidate SHA; independent Tester verdict |

Repository-specific commands must be recorded by Lead Developer after design and before implementation. The current Platform Manager instructions require an audit of registered agent files and affected skills/instructions/prompts/wiki and a full Test Specialist smoke matrix for agent-fleet/workflow changes; the user-source smoke waiver does not override this requirement. `npm test` is declared in the repository package manifest but was not run for this documentation task. No live service, scheduler, Telegram delivery, credential or external notification setup was accessed or tested.

## Branch, PR and authority plan

- **Repository:** `ictnet-solutions/stoiq`.
- **Source branch:** top-level `develop`. Planning snapshot HEAD `2051125c6dd7b952a5d411a2f766aeac7c80dade`; reported 2 commits behind `origin/develop`. Re-synchronize and record actual branch-point SHA before any future branch.
- **Feature branch proposal:** `issue-33-leadership-scheduler-telegram`; proposed name only, not a created or verified branch.
- **Independent feature PR target:** `develop`; record separately from source and feature branch.
- **Workspace / native Development link:** dedicated absolute issue workspace under `..\code-development-branches\issue-33-leadership-scheduler-telegram`; resolve and verify before work. Issue #33 exists; no workspace or branch was created by this task, and native GitHub Development linkage is not verified here.
- **Issue URL:** https://github.com/ictnet-solutions/stoiq/issues/33. **Implementation SHA / tested SHA / PR URL:** pending.
- **Approvals:** Platform Manager scope/governance; CEO or authorized decision-maker for business and notification policy where required; security review; independent Test Specialist exact-SHA verdict; required CI and code review.
- **Issue #33:** exists and is open. Issue creation does not update a project board. Any later implementation, branch, PR, merge, closure or cleanup remains subject to its separate gates.
- **Release:** out of scope. No release branch, release candidate, smoke result, release sign-off, merge SHA, tag or publication is claimed.

## Risks and rollback

- **Privacy/security:** task details or personal data sent to the wrong destination; credential theft or leakage; overly broad agent or Telegram permissions; stale recipient configuration. Mitigate with allowlists, least privilege, approved payload schemas, redaction, managed secrets, rotation, audit and fail-closed authorization.
- **Delivery/failure:** duplicate or missed follow-up, false completion, stale timers after restart, race conditions, rate limiting, uncertain delivery, and retry storms. Mitigate with durable idempotency, backoff, explicit receipts, monitoring, manual recovery and a kill switch.
- **Governance:** unsolicited CEO alerts, business decisions delegated to automation, or a scheduler acting without approved policy. Mitigate with explicit human/Platform Manager approvals, routine suppression and exception-only controls.
- **Rollback:** disable the feature flag/scheduler and Telegram route, revoke or rotate the affected credential if exposed, preserve sanitized audit/ownership evidence, and return to manual coordinator follow-up. Never delete task state needed for accountability.

## Duplicate search and follow-up

- Verified native-search results and exact commands are recorded above; the matching results are existing open issues #32 and #33, with zero closed matches for these queries. This differs from the earlier coordinator-reported “empty” searches recorded before issue publication; retain that earlier report as historical, not current search evidence.
- Existing labels on #32 and #33 are `documentation`, `enhancement`, `feature`, verified with `gh issue view`; no label-creation or issue-write command was run.
- **Next owner:** Development Manager to route the verified issue package to Lead Developer for the next ordered step. Scheduling, timed dispatch, live Telegram, credentials/configuration, external notification setup, and unattended retries remain explicitly deferred; no implementation or live-send task is underway.
