---
title: "Host Job Hierarchy - 2026-10-18"
type: workflow-log
source_paths:
  - "host-jobs.mjs"
  - "agent-command-server.mjs"
  - "agent-command-center.html"
  - "loops.html"
  - "docs/host-jobs.md"
  - "tests/host-jobs.test.mjs"
  - "tests/host-jobs.playwright.mjs"
  - "tests/loops-trace.playwright.mjs"
  - "http://localhost:4173/api/state (events, requestId hierarchy-live-20261018-153947)"
  - "http://localhost:4173/api/state (events, requestId loops-hostjobs-20261018-172112)"
related:
  - "[[Workflows]]"
  - "[[Fleet Coordination]]"
  - "[[Command Center Change Log - 2026-09-12]]"
  - "[[Canvas Agent Isolation - 2026-10-17]]"
status: open
supersedes: []
superseded_by: []
created: 2026-10-18
updated: 2026-10-18
---

# Host Job Hierarchy - 2026-10-18

requestId `hierarchy-live-20261018-153947`. Coordinator: Platform Manager. Parent **open** - live activation **blocked** awaiting explicit user approval to restart shared server.

Scope: user-approved local application fix. **Not** a Code Develop Loop run. No commit, push, publication or merge authorized; exact pushed-SHA/merge gates do not apply. Working-tree evidence only, base HEAD `7cb23c35514ff4ce765e6ab86ec6d9954e32505f` (uncommitted).

## Change

- `host-jobs.mjs`: workspace-scoped, incremental reader of local Copilot `session-state/*/events.jsonl` journals (1 s poll; `HOST_JOBS_DIR` override, `off` disables). Allowlisted metadata only; no prompts, commands, results, paths or raw records published.
- `agent-command-server.mjs`: host jobs added to `/api/state` and SSE `/events`, separate from fleet events, prompt history and token totals.
- `agent-command-center.html`: separate **Host subagent jobs** panel, sidebar navigation and live feed.
- Identity: host session/agent/invocation IDs, parent agent name, requestId/taskId only when present in actual assignment text (else unknown).
- States: processing; explicit `subagent.completed/failed/cancelled` terminal precedence; task-tool return = dispatch ack, not completion; 5 min no evidence/source loss = **stale** (unknown); restart replay; SSE snapshot and browser reconnect/reload; 200-job cap, unfinished first.
- Host child jobs are **distinct from registered fleet agents**; observation does not register, invoke or replace a fleet request.
- Runtime detail and limits: `docs/host-jobs.md`. Local journal adapter only; not a universal VS Code/SDK jobs API.

## Actual invocations (same requestId)

| taskId | Owner | Evidence (event IDs) | Result |
| --- | --- | --- | --- |
| `repair-live-hierarchy` | Developer | assign `167637b6`, ack `165b0342` (04:41:35Z), result `bb45e6d6` (04:51:04Z), terminal `0e49fd15` | completed. Changed files above + tests/docs. 20/20 unit/server/state/import; host-jobs Playwright pass; real-source pass while own child running (`hierarchy-live-developer`, parent Platform Manager, background, processing); 5 regressions pass; legacy smoke blocked (pre-existing). |
| `validate-live-hierarchy` | Test Specialist | assign `2c96c530`, ack `fd0f1bf8` (04:52:50Z), result `18701cad` (05:01:03Z), terminal `1b4e8bf8` | Returned "BLOCKED - working-tree, not exact-SHA" under loop rules; PM ruled SHA gates N/A for this local fix. Functional evidence below. |
| `repair-real-source-test` | Developer | assign `67782b78`, ack `a0d9572b` (05:02:04Z), result `faedb0c4` (05:02:51Z), terminal completed | completed (Developer self-check only). Changed `tests/host-jobs.playwright.mjs` only: real-source branch checks latest observed assignment for this request against fresh API status; deterministic fixture unchanged. Developer reran `--real-source` PASS (live `hierarchy-live-acceptance`, processing), fixture PASS, unit 4/4, `node --check`/`git diff --check` PASS. Independently retested: see `retest-real-source-test`. |
| `retest-real-source-test` | Test Specialist | PM dispatch noted in PM lifecycle `1b8a6b5a` (05:04:14Z; no separate PM->Test Specialist assignment message in API), ack `23536b6f` (05:04:16Z), result `3bf5abbb` (05:04:53Z), terminal `f991dec4` completed | **PASS**, no edits. `--real-source` PASS (latest actual background job `hierarchy-live-acceptance`, parent Platform Manager, taskId `validate-live-hierarchy`, processing; UI matched fresh API). Deterministic fixture PASS. `tests/host-jobs.test.mjs` 4/4 PASS (processing until explicit `subagent.completed`; terminal failed/cancelled stay terminal). Running-until-terminal coverage not weakened. Tested `tests/host-jobs.playwright.mjs` `91ab0e0`. |
| `document-live-hierarchy` | Documentation Analyst | ack `15ef4919` (05:02:30Z), result `48bca66c`, terminal `0c58c0d7` | this page + MOC link. |
| `document-retest-outcome` | Documentation Analyst | ack `5ec0de61` (05:05:15Z) | retest evidence added to this page. |

All times UTC, 2026-10-18. Event IDs are prefixes of command-center event IDs.

## Independent test evidence (Test Specialist, isolated servers)

- `node --test tests/host-jobs.test.mjs` 4/4 PASS; with `agent-command-server.test.mjs` 7/7, `command-center-state.test.mjs` 4/4, `custom-agent-import.test.mjs` 5/5 = 20/20 PASS.
- `node tests/host-jobs.playwright.mjs` deterministic PASS (API/SSE/UI, safe rendering, fleet separation, dispatch-vs-completion, terminal cleanup, reload/reconnect).
- Actual live invocation: isolated server (port 4498) on real journal showed `hierarchy-live-acceptance`, parent Platform Manager, same requestId, taskId `validate-live-hierarchy`, background, processing; Playwright confirmed in `#hostJobFeed`.
- `node tests/full-smoke-test.mjs` isolated PASS (does not prove actual inter-agent execution edges).
- Regressions PASS: canvas-agent-isolation, custom-agent-navigation, communication-flow, canvas-tabs, token-utilization.
- No confirmed production defect.
- Tested file hashes: host-jobs.mjs `a773eaa`, agent-command-server.mjs `924398f`, agent-command-center.html `0b43bad`, tests/host-jobs.test.mjs `f41ffa8`, tests/host-jobs.playwright.mjs `5f06ebc`, docs/host-jobs.md `4bd8dde`. `tests/host-jobs.playwright.mjs` later changed to `91ab0e0` by `repair-real-source-test`; that hash independently retested PASS 05:04:53Z. Others unchanged at 05:05Z.

## Defects / follow-ups

| ID | Owner | State |
| --- | --- | --- |
| `--real-source` test expects historical, now-completed Developer job still processing (freshness-sensitive test assumption, not product defect) | Developer (`repair-real-source-test`) | **closed** - fix 05:02:51Z, independent retest PASS 05:04:53Z (`3bf5abbb`) |
| `tests/command-center.playwright.mjs` duplicate `mkdtempSync` import blocks legacy smoke (pre-existing) | Platform Manager routing | open, no fix authorized in this scope |
| Merge-conflict markers in `package.json` and `.github` customization files (pre-existing) | Platform Manager | open, no fix authorized in this scope |

## Activation

Shared `localhost:4173` = node PID 4576, healthy, **old code**: `/api/state` keys `agents,events,tokens,retryQueue` - no `hostJobs` (rechecked 2026-10-18 05:05Z). No restart authorized or performed. Activation blocked pending explicit user restart approval (PM lifecycle `1b8a6b5a`). Browser reload cannot upgrade it.

## Gaps

- No full end-to-end live activation acceptance.
- CEO/Secretary/Research business edges not tested; not certified. Full fleet smoke not claimed.
- Other hosts/SDKs without this journal remain unobservable.

## Loops right-rail follow-up

requestId `loops-hostjobs-20261018-172112`; coordinator Platform Manager. User-requested outcome: move the Overview host-subagent detail feed and observed Host jobs sidebar list into collapsible right-side panels on Loops. Existing `[[Workflows]]` MOC entry already points here; no link relocation was needed.

- Developer task `loops-hostjobs-move` returned completed (command-center result event `e18d870a`; terminal `1690b00b`). Changed `loops.html`, `agent-command-center.html`, `tests/host-jobs.playwright.mjs`, `tests/loops-trace.playwright.mjs`, and `docs/host-jobs.md`. Overview-only duplicate navigation/panel removed; fleet UI retained. Loops now shows workspace host evidence separately from the selected loop, with collapsed-by-default summaries/counts/source, bounded detail scrolling, responsive mobile stacking, explicit unknown identity/source and disconnected states, and live updates preserving disclosure, focus, and scroll.
- Independent Test Specialist task `loops-hostjobs-validation` returned **blocked for formal acceptance**, not a product-test failure (result event `679560ce`; terminal `1e4d1233`). Local checks passed: `node --test tests/host-jobs.test.mjs` (4/4); `node tests/host-jobs.playwright.mjs`; `node tests/loops-trace.playwright.mjs`; isolated invalid-source/empty-state Playwright harness; scoped `git diff --check`; and `/health` reported `ok=true`, 8 agents. No reproducible defect found in exercised scope.
- Formal stable-revision acceptance remains withheld: tested branch `feature/3-agent-promotion-fleet-expansion`, HEAD `7cb23c35514ff4ce765e6ab86ec6d9954e32505f`, had a dirty, uncommitted worktree. Tester made no edits or commit/push. `package.json` conflict markers prevent aggregate npm scripts; no full smoke or actual host-job invocation was claimed. Shared-server restart, model calls, profile edits, installation, commit, and publication were not performed or requested.
- Follow-up: Platform Manager owns any authorized isolated stable revision and scoped revalidation. This documentation records local evidence only; it does not grant acceptance or publication approval.
- Documentation task `loops-hostjobs-record`: Documentation Analyst; completed 2026-10-18. Evidence: this page and command-center request events; linked from existing `Brain/wiki/index/Workflows.md` entry (not edited). Next owner: Platform Manager for formal acceptance follow-up.