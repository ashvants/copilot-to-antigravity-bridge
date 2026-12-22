---
title: "Selectable local Copilot goal-analysis executor"
type: issue-specification
status: live-activation-verified-auth-readiness-unverified-formal-acceptance-blocked
created: 2026-10-17
updated: 2026-10-17
request_id: "loops-executor-20261017-001"
task_id: "executor-specification"
owner: "documentation-analyst"
coordinator: "platform-manager"
source_paths:
  - "agent-events.json"
  - ".github/skills/code-develop-loop/SKILL.md"
  - ".github/skills/code-develop-loop/references/issue-specification.md"
  - ".github/instructions/company-profile.instructions.md"
  - "GIT_STRATEGY.md"
  - "package.json"
  - "tests/executor-independent-retest-20261017.md"
related:
  - "[[Workflows]]"
  - "[[Code Develop Loop]]"
  - "[[workflows/issues/loop-engineering-canvas|Original Loops specification]]"
  - "[[workflows/loops/loops-executor-20261017|Executor run audit]]"
  - "[[workflows/loops/loops-ui-20261017|Earlier Loops UI audit and supersession record]]"
---

# Selectable local Copilot goal-analysis executor

## Current result — 2026-10-17

The approved executor is implemented in a **dirty, uncommitted local snapshot**. Independent local functional checks ultimately passed, but the Test Specialist's formal verdict is **BLOCKED** because these fixes are not an isolated stable pushed commit; HEAD `0b7f24cf6b94d09df29e1c619a941a0dc7b79623` does not identify them. The UI reported READY and actual Execute calls completed `running` → `awaiting_review` with goal output, zero exposed tools/tool requests and exit 0. This is analysis-only; it does not perform the canonical twelve-stage code workflow.

**Activation is now verified by the attributed Developer restart report; authenticated readiness remains unknown.** The live listener is PID 19572; read-only health/UI/capability/loop endpoints returned HTTP 200 and installed CLI version is 1.0.91. No live user goal or model call was made. The focused Test Specialist banner scope passed; formal exact-SHA acceptance remains **BLOCKED** because tested UI/test changes are untracked and no isolated stable pushed commit identifies them. No commit, push, GitHub issue, PR or merge was requested or performed. The original twelve ACs remain the approved contract; neither earlier local results nor the activation check is criterion-by-criterion exact-SHA acceptance. See the [[workflows/loops/loops-executor-20261017|run audit]] for provenance, limits and next steps.

### Live activation update — 2026-10-17

Developer's same-request return `778273be-d7de-417c-8592-58f27e8d43ee` reports detached listener PID 19572 (`loops-executor-live-20261017`), preserved configuration/profile settings, HTTP 200 on health/root/Loops/capability/owner-loop read routes, and installed CLI 1.0.91. Capability says installed `true`, auth `unknown`; readiness route returned 401 because administrator credentials were not supplied. No credentials were modified, no readiness model probe or live goal was run, and no install or GitHub operation occurred.

Test Specialist's focused return `9f8d44e8-eb43-4d13-9e53-cdc02655a42a` reports 10 banner-state checks and the historical attempt label passed. Live UI selection was read-only: 8 GET requests, zero non-GET attempts, zero page errors, no save/login/readiness probe/execute, and consent remained unchecked. The banner now says **“Copilot installed - sign in and check readiness”** and explicitly does not imply authenticated readiness. Existing saved loops remain Manual until a user explicitly selects and saves Local Copilot.

User flow: reload; choose Local Copilot; authenticate with existing Administration credentials; consent; run **Check readiness** (may consume external model quota); save the definition; then **Execute Goal**. Successful execution returns analysis awaiting review, not automatic coding.

## Identity, authority and evidence

- **Type:** Feature. Proposed label: `enhancement`; existing repository labels not verified or applied.
- **Request / task:** `loops-executor-20261017-001` / `executor-specification`.
- **Company:** Agent control; company goal not set in the authoritative profile.
- **Research revision:** Actual Research Analyst return `e3436896-0107-4b7f-aae6-e3f6b53cfcfe`, `agent-events.json`, 2026-10-17T08:33:24.789Z; no separate revision identifier supplied.
- **Final operational decision:** Platform Manager event `3e2ba321-8a4a-40c8-b541-60c26df9102d`, 2026-10-17T08:34:15.270Z. The message records `APPROVED WITH CHANGES` then `APPROVED`: incorporate the restricted analysis-only design below.
- **Assignment:** PM event `07a8eacf-a180-42c2-8417-a556ddf6c871`, 2026-10-17T08:34:15.280Z, plus supplied bounded worker request.
- **Authority boundary:** This task writes local wiki only. Parent user authorization covers stated local development/testing/activation, not GitHub publication. This document does not approve implementation, publication or parent closure. PM must check the returned specification before the next actual handoff.

## Summary and scope

The user wants an executor dropdown and working Execute Goal, replacing the existing unconditional no-executor blocked fallback with actual availability, selection and execution status.

Research verified installed Copilot CLI **1.0.91**, usable existing authentication and a generic **READY** response with zero exposed tools, zero tool requests, result exit code 0 and OS exit 0. This was a CLI probe, **not application E2E or independent acceptance**. Bare `--available-tools` exposed 21 tools; it must not be used as an empty allowlist. No installation is needed.

Approved scope: server-owned allowlisted `local-copilot` executor; ordinary non-sensitive user goal only; external-processing disclosure; isolated nonrepository working directory; strict no-tools arguments; actual process/JSONL/output/result/exit lifecycle; scoped persisted selection/runs/status/logs; cancel/recovery/reconnect; authenticated local-origin controls.

Execution is **goal analysis/planning only**, not automatic twelve-stage implementation. Stage 1/2 may display actual analysis/planning evidence, then stop at **awaiting approval**. CLI output is not independent research review, PM approval, an agent handoff acknowledgment, test acceptance, issue publication or a PR.

Out of scope: browser-provided commands/paths/flags, arbitrary shell, unrestricted/autopilot/all-tools execution, repository/code/private-context transmission, secret processing, coding tools, new SDKs/agents/customization, GitHub operations, commits/push/merge, retention/deletion changes.

## Testable acceptance criteria

- [ ] **AC-01 — Selector/readiness:** Allowlisted executor selector persists with the owner-scoped loop definition, reloads correctly and is copied immutably into each run. Unknown IDs are rejected server-side. Show installed/configured/auth-readiness separately, with actionable unavailable reasons. Installed alone never means READY. Existing blocked history remains readable.
- [ ] **AC-02 — Protected execution/settings:** Reuse existing admin authentication for start, cancel, executor settings/readiness and sensitive run output/status streams. Enforce local peer, trusted Host and Origin rules, deny cross-origin/untrusted requests and unknown executor IDs before spawning or changing state. Owner selection is not authentication. Browser input cannot set executable, cwd, shell or permission flags. Test missing/invalid admin credentials, foreign origins/hosts, malformed inputs and command/path injection.
- [ ] **AC-03 — External-data boundary:** Before execution, disclose that only the ordinary goal is sent to the external service and warn not to include sensitive information. Reject known secret-bearing inputs without echoing them. Never read/attach repository files, private code, customization instructions, environment dumps or secrets to the prompt. Use an isolated nonrepo cwd, no inherited repository context or unintended MCP configuration; whitelist required environment without exposing credentials. Legitimate CLI authentication remains local. Do not claim perfect sensitive-text detection, filesystem sandboxing or zero CLI metadata writes.
- [ ] **AC-04 — Enforced no-tools spawn:** Spawn only the server-resolved installed absolute native executable with `shell:false` and server-built argv. For verified 1.0.91 use the explicit nonmatching sentinel `--available-tools=__loops_no_tools__`, deny shell/write/url, disable builtin MCPs/custom instructions/remote/export and auto-update. Never substitute bare `--available-tools`, all-tools or unrestricted mode. Verify actual exposed tool count 0 and no tool requests; fail closed on unsupported version/flags or unexpected tool access. No install performed.
- [ ] **AC-05 — Identity/snapshot/dedup:** Reserve/persist a run before spawn with immutable owner/loop/definition version/goal/executor/approval-scope snapshot and correlated run/request/task/session identifiers. Reject foreign/unknown scopes, enforce start idempotency and bounded concurrency; duplicate clicks/retries cannot spawn duplicate workers. Editing/deleting a definition never rewrites historical runs. Two owners/loops with shared names cannot mix records or events.
- [ ] **AC-06 — Structured output and terminal truth:** Parse real JSONL across chunk boundaries; render actual bounded assistant output, not fabricated progress. Success requires a valid correlated final result with `exitCode=0` **and** actual child close code 0; a delta, turn-end, API receipt or idle event is insufficient. Detect spawn failure, auth failure, malformed/oversized/partial JSONL, session errors, nonzero result/exit, missing final result and timeout. Contradictory result/exit fails. Record truthful sanitized terminal evidence once; later replay cannot overwrite it.
- [ ] **AC-07 — Resource limits:** Document and enforce numeric limits for goal size, JSONL line size, retained output/event buffers, concurrency, execution timeout and cancel grace period. Test each boundary and over-limit case; output floods cannot grow memory/disk unboundedly or deadlock child pipes. Parse/retain only allowlisted sanitized fields, not raw context/checkpoint dumps. Do not change general retention/deletion policy.
- [ ] **AC-08 — Actual activity/heartbeat:** Persist/display supervisor process-liveness heartbeat separately from last observed worker-output activity. Supervisor interval is at most 60 seconds while supervised; label source/time and documented stale threshold. Quiet process is not agent progress. Show no observed activity when none exists; no timer-driven stage completion or invented agent heartbeat.
- [ ] **AC-09 — Cancel and recovery:** Authorized scoped cancel stops/reaps only the exact child and descendants using tested Windows containment/start identity, with bounded grace/escalation. Never kill by global process name or reused PID. Timeout and cancel produce distinct truthful terminal results. After server restart, previously active runs become interrupted/unknown unless the exact live process can be safely verified; never silently replay/resume, duplicate spawn or invent success.
- [ ] **AC-10 — UI observation/reconnect:** Actual output, status, errors and terminal result update through scoped polling or SSE, with a documented transport choice. Run switching, replay/duplicates, out-of-order events and reconnect preserve owner/loop/run scope and newer terminal states. Persist cursors/sequence as applicable; show disconnected/reconnecting truthfully. Reconnect/reload never starts execution. Escape output as text, including hostile markup.
- [ ] **AC-11 — Honest gates/legacy compatibility:** Successful analysis ends awaiting approval, with stage 1/2 evidence only where actually produced. No synthetic PM approval/research acceptance/test/PR or automatic twelve-stage continuation. Legacy blocked attempts stay immutable and accurately labeled; only new attempts use the selected ready executor. Missing executor/auth still produces truthful actionable blocked/unavailable status.
- [ ] **AC-12 — Real smoke/regressions/docs:** Developer performs an actual benign READY run through implemented UI/API with admin/local-origin protection, captures correlated output/result/exit, zero exposed tools/tool requests and no tool file writes, then verifies terminal cleanup. Independent Test Specialist repeats applicable acceptance separately. Cover desktop/mobile, keyboard access, selection persistence, scoping, legacy blocked behavior and existing suites. Update README/API/architecture/wiki limits and sanitized evidence in the same cycle. No fabricated test pass or exact-SHA acceptance.

## Technical approach and expected paths

Developer should reuse `node:child_process.spawn` and the existing admin pattern, keeping executor policy server-owned. Resolve/verify the installed absolute native binary from the research evidence; do not invoke a browser-supplied path or shell wrapper. Keep subprocess supervision, bounded JSONL parsing, process identity and cancellation in a small focused adapter module. No new production dependency is justified.

Research-proven argument contract (not an instruction to execute during this documentation task):

```text
-C <isolated-nonrepo-directory> --no-auto-update --no-custom-instructions
--disable-builtin-mcps --available-tools=__loops_no_tools__
--deny-tool shell --deny-tool write --deny-tool url
--no-ask-user --no-remote --no-remote-export --no-color
--log-level none --output-format json --stream on -p <ordinary-goal>
```

The research probe used `C:\Windows\Temp`; implementation should use an isolated dedicated nonrepo directory. Exact native installation path is in the preserved research event; do not copy account details or credentials into settings, UI or logs. Tool denial is not an OS filesystem sandbox; the CLI may write its own session/usage metadata.

| Expected path | Planned responsibility; not an implemented change |
| --- | --- |
| `agent-command-server.mjs` | Trusted localhost binding/request checks, existing admin guard, capability/settings/start/cancel/output integration |
| `loops-domain.mjs` | Executor selection, immutable scoped run snapshots, state transitions, legacy compatibility and dedup |
| `loops.html` | Selector/readiness, disclosure, actual output/status/cancel, scoped observation and accessibility |
| New focused adapter module, name pending Developer | Fixed native spawn/argv, bounded parsing, identity, timeout/cancel/recovery |
| `tests/loops-api.test.mjs` and focused new process tests | Auth/origin/scoping/idempotency, process failure and stream boundary matrix |
| Existing/new Loops Playwright tests | Real UI output, selector persistence, reconnect, mobile and legacy behavior |
| `README.md`, `Brain/wiki/workflows/Code Develop Loop.md`, linked run/spec | Actual capabilities, API/access boundaries, analysis-only limits and evidence |

Preserve dirty source content and existing raw sources. Extend schemas compatibly; do not reset run storage or migrate unrelated Brain content. Distinguish new executor runs from legacy blocked attempts. Exact endpoints, adapter filename and numeric limits must be recorded by Developer before acceptance, within approved scope.

## Test plan

| Criteria | Checks / commands or steps | Required evidence |
| --- | --- | --- |
| AC-01/05/11 | Focused domain/API tests; save/reopen, cross-owner references, duplicate starts, old blocked fixtures | Assertions, immutable before/after snapshots and spawn count |
| AC-02/03/04 | API denial matrix; adapter argv/cwd/environment tests; non-sensitive tool-count probe | Denied responses with no spawn/writes; actual fixed argv contract, tool count 0 |
| AC-06/07 | Controlled child fixtures: chunked/malformed/oversized/flooded JSONL, auth/spawn errors, missing/conflicting result, timeout | Bounded buffers, sanitized errors, result-plus-close correlation and numeric limits |
| AC-08/09 | Quiet child, observed output, stale observation, targeted cancel/descendants, isolated restart and PID reuse | Distinct activity timestamps, terminal states, no leaked child or unrelated process kill |
| AC-10/12 | Desktop/mobile browser; switch owners/runs, reconnect/replay and hostile output | Sanitized screenshots/logs, scoped transport events, no unintended mutation |
| AC-04/06/11/12 | Actual benign implemented UI/API READY, then independent repeat | Run/request/session identity, final result and OS exit 0, no tool requests/writes, awaiting approval |
| Regression | `npm run test:loops`, `npm test`, `git diff --check` | Actual commands/counts/failures and preserved unrelated work |

Commands are read from `package.json`; none executed here. Focused new test filenames/commands remain Developer-owned. Manifest exposes no lint/type/build scripts; do not invent successful checks. Required remote CI/protections are unverified. Live smoke/restart is parent-coordinated, not authorized for this worker. Local independent evidence must identify frozen tested content because commits/push are prohibited; it is not canonical exact-pushed-SHA publication acceptance.

## Branch and review plan

- **Repository:** `ictnet-solutions/stoiq`.
- **sourceBranch / branch point:** `develop` proposed by policy; source SHA/branch point not established. Developer return reports working branch `feature/3-agent-promotion-fleet-expansion` and unchanged HEAD `0b7f24cf6b94d09df29e1c619a941a0dc7b79623`; not freshly Git-verified by Documentation Analyst and not a stable tested commit.
- **featureBranch proposal:** `feat/<issue-number>-local-copilot-goal-analysis`; placeholder only, no real issue number or branch creation. Existing working branch is reported above; no new feature branch was created.
- **Independent prTargetBranch:** `develop` proposed, separately confirm before any later authorized publication.
- **Issue/PR/commit links:** None; no GitHub action authorized. Existing labels/duplicates not checked.
- **Reviews:** PM checks scope/spec and receives Developer result; independent Test Specialist owns acceptance. Exact-SHA/CI/reviewer/publication gates remain open.
- **Policy conflict:** Repository draft-PR/name convention differs from canonical loop issue-number/PR-after-testing rules. Resolve with PM before any future Git operation; no exception invented here.

## Risks, rollback and documentation

- External model use may consume premium requests; research used two generic calls, each reporting one premium request. Do not promise cost-free/offline execution.
- CLI auth principal/source, descendant containment, error schema and cross-platform support remain unverified. This approval targets the installed Windows CLI, not unsupported platforms.
- Sensitive-goal warnings and secret guards do not guarantee arbitrary text is safe. Do not transmit known secrets/private repository context; fail closed and escalate new data-sharing requirements.
- Rollback owner: Developer under PM coordination. Disable executor availability/start, stop verified owned processes, restore only reviewed task-specific application changes and preserve legacy/new run audit evidence. Never reset dirty work or delete histories. No retention/deletion-policy change is authorized.
- After implementation, update README and workflow capability statements with actual status, access controls, external-processing disclosure, no-tools/no-repo limits, limits/transport/recovery semantics and test artifacts. Preserve prior delivery history; supersede only specific obsolete capability claims with dated evidence.

## Missing evidence / next gate

Activation is recorded from the attributed restart report; live authenticated readiness and a live goal execution are not verified. Still missing: fresh Git status/branch/SHA, numeric resource limits and transport/containment details, and a criterion-by-criterion mapping against all ACs. Formal acceptance on a stable pushed SHA, remote CI, publication and parent closure remain out of scope/not established. Research READY alone is not application acceptance.

### Relayed implementation and validation result — 2026-10-17

Source: Developer implementation/fix returns `ddca6182-7b2c-48fa-825e-87c26cadea9d` and `7d29b443-8e73-45b4-abd2-44c2bb880667`, and Test Specialist return `4515bf01-dc12-4627-8aad-f6f4670dd4c7` in `agent-events.json`; see the [independent retest report](../../../../tests/executor-independent-retest-20261017.md). Documentation Analyst read these sources but did not rerun tests, query live services or inspect screenshot contents. The formal verdict is `BLOCKED`, not `TESTING PASSED`.

- **Implemented safeguards/features reported:** selectable Manual handoff or Local Copilot goal analysis; persisted selection; admin login, local-origin checks and explicit external-processing consent; installed CLI 1.0.91 with fixed no-tools flags, isolated nonrepository working directory and no repository/code context forwarding. Bounded JSONL process output, polling/reconnect, supervisor heartbeat distinct from model activity, Windows-child cancellation and restart-to-interrupted handling are reported. Ordinary non-sensitive goals only. The secret/person-information guard is best-effort, not an OS sandbox. No automatic coding, publishing or merging.
- **Documentation:** Developer's returned changed-file list includes `README.md` alongside runtime/tests. Documentation Analyst did not independently inspect that README diff. The then-current wiki status update preceded activation; see the dated activation update above.
- **Observed run:** Independent isolated test used two generic calls: zero-tools readiness and one actual browser Execute Goal. It observed `running` → `awaiting_review`, READY goal output, zero tools/tool requests, result/OS exit 0, and stage evidence only for goal analysis. Desktop/mobile, invalid/valid admin credentials, saved/reloaded selection, explicit consent, offline/reconnect and no-replay checks passed with zero browser errors. Session/run IDs and exact steps are in the test report. CLI quota was consumed.
- **Independent validation:** all four initial P2 findings were resolved (session error, session ID mismatch, late terminal callback and scoped polling race). Final report: **52 Node executions, 45 distinct tests, three browser passes; zero executed failures**. Developer's final `npm test` report: **41 Node tests and 26 exploratory checks**, all browser suites passed. These checks passed on the dirty local snapshot; they do not identify pushed code. Test Specialist verdict: **BLOCKED** pending an isolated stable pushed commit; formal exact-pushed-SHA acceptance remains blocked.
- **Screenshots (provenance paths, not committed):** `C:\Users\user\AppData\Local\Temp\executor-independent-Lzczs1\desktop-ready.png`, `C:\Users\user\AppData\Local\Temp\executor-independent-Lzczs1\mobile-ready.png`, `C:\Users\user\AppData\Local\Temp\executor-independent-Lzczs1\desktop-offline.png`.
- **Next:** PM owns any acknowledgment or further authorization. Activation is now recorded. Formal exact-SHA acceptance remains blocked; authenticated readiness, live-goal execution and criterion-by-criterion AC mapping remain unverified.
