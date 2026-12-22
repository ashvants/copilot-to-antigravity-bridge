---
title: "Ollama administration GUI and read-only probe"
type: issue-specification
source_paths:
  - "administration.html"
  - "agent-command-server.mjs"
  - "ollama-admin.mjs"
  - "ollama-admin.test.mjs"
  - "ollama-admin-server.test.mjs"
  - "tests/ollama-admin.playwright.mjs"
  - ".github/workflows/release.yml"
  - "docs/ollama-administration.md"
  - "Brain/wiki/workflows/loops/ollama-admin-gui-20261107.md"
related:
  - "[[Workflows]]"
  - "[[Fleet Coordination]]"
  - "[[workflows/loops/ollama-admin-gui-20261107|Ollama administration run record]]"
  - "[[../../../../docs/ollama-administration|End-user and technical guide]]"
status: "approved scope documented; overall independent test verdict TESTING FAILED; parent remains open"
created: 2026-11-07
updated: 2026-11-07
---

# Ollama administration GUI and read-only probe

## Title, type and labels

- **Title:** Ollama administration GUI and read-only probe.
- **Type:** Local administration feature; documentation record only, no GitHub issue was created.
- **Verified existing labels:** Not checked; no labels applied.
- **Request ID / task ID:** `aa916c10-3aed-425f-ae5e-0e9a4a91566e` / `ollama-admin-gui`.
- **Coordinator/owner:** Lead Developer (`lead-developer`); bounded implementation owner `developer-agent-1`; review owner: Lead Developer (`lead-developer`); independent tester `test-specialist`; documentation owner `documentation-analyst`. No Senior Developer was invoked for review.
- **Approval trace:** Approved implementation scope was supplied by the assigning Lead Developer and reconciled with same-request command-center messages. Review/test findings are attributed in [[workflows/loops/ollama-admin-gui-20261107|the run record]]. This page does not claim an independent Research Analyst approval that was not observed.

## Summary and background

Add an authenticated Ollama configuration panel to command-center Administration. Save a validated loopback destination/model/config and provide a rate-limited, read-only test that checks only Ollama version and installed model tags. The saved derived `OLLAMA_*` mapping is a requested future integration contract only: no Python adapter source is present to verify names/options, and saving settings does not wire or enable generation/cache.

The approved implementation paths reported by Developer were `administration.html`, `agent-command-server.mjs`, `ollama-admin.mjs`, `ollama-admin.test.mjs`, `ollama-admin-server.test.mjs`, `tests/ollama-admin.playwright.mjs`, and `.github/workflows/release.yml`. No application/test files were edited for this documentation assignment.

## Acceptance criteria

- [x] **AC-01: Authenticated settings:** Ollama settings/probe API is protected by existing command-center administrator authentication; panel is hidden before login and collapses/hides on logout.
- [x] **AC-02: Saved settings only:** Defaults are not probed until saved; test route accepts no destination/options body and uses saved settings only; unsaved edits invalidate prior Ready result.
- [x] **AC-03: Bounded loopback diagnostic:** Validate loopback destination and bounds; read-only `GET /api/version`, then `GET /api/tags`; report reachability and configured model/tag presence; no inference, generation or pull.
- [x] **AC-04: Review correction:** A non-2xx `/api/version` response correctly reports that the service responded (HTTP status exists), without claiming successful version validation or model availability.
- [x] **AC-05: Documentation and traceability:** This specification, run record, MOC link and end-user/technical guide record the implementation and its limits.
- [ ] **AC-06: Overall independent acceptance:** **Not met.** Test Specialist verdict was `TESTING FAILED`; required refresh countdown failed twice and loops isolated readiness failed. No independent retest has cleared either failure.
- [ ] **AC-07: Runtime adapter:** Deferred separate stage. Verify Python adapter source, environment names/options ranges and host topology before enabling generation/cache; no adapter or generation code is evidenced in this repository.

## Technical approach

Use existing administrator session for `/api/admin/ollama/settings` GET/POST and `/api/admin/ollama/test` POST. Persist validated settings; derive the requested future environment names. Probe saved loopback destination with read-only GET requests and bounded response/timeout handling. Treat any received HTTP status as evidence of service response; separately validate response/version/model data. The browser calls the command center, which performs network requests from its own process host. A future Python host's loopback resolves on that host; it is not automatically routed to the command center. No Ollama API credential is used.

**Review finding and narrow fix:** Lead Developer identified that non-2xx `/api/version` returned `unexpected-http` but the previous reachability classification treated `serviceReachable` as false, although an HTTP response proves the service endpoint responded. Developer's narrow fix classifies service as reachable whenever an HTTP status is present; version/model success remain false. No unrelated code or tests were changed as part of the bounded diagnosis; this documentation records the code change already included in the developer's changed-path list.

### Approved implementation paths

- `administration.html`
- `agent-command-server.mjs`
- `ollama-admin.mjs`
- `ollama-admin.test.mjs`
- `ollama-admin-server.test.mjs`
- `tests/ollama-admin.playwright.mjs`
- `.github/workflows/release.yml`

### Scope exclusions

No Python adapter, generation/cache runtime wiring, inference, model pull/download, API credential, external/non-loopback service support, agent hierarchy/config changes, GitHub issue creation, branch/commit/PR, merge, release or publication in this assignment.

## Test plan and actual evidence

| Criterion/check | Expected | Actual |
| --- | --- | --- |
| Ollama unit + server tests | Unit/API validation and error paths pass | Independent Test Specialist: 6/6 PASS |
| Ollama browser test | Auth visibility, save/test, invalidation/logout, panel compatibility | Independent Test Specialist: PASS; fixture observed only `/api/version` and `/api/tags` |
| Related Redis/state/server, branding and Loops regressions | No unrelated regressions | 29/29 Redis/state/server PASS; branding/Loops checks reported passing |
| `node tests/refresh-countdown.playwright.mjs` (required regression) | Countdown and one automatic refresh | Report `5b7ad25a-63dd-4552-a629-a60e92ef0733` records two failed attempts: line 59 timed out waiting for "auto refresh in 4 secs"; line 61 expected one refresh and observed zero. Developer diagnosis event `c9a2ac82-98c4-4b07-a08b-dc35c74ce470` reports one reproduction of line 61. A timer race is hypothesis only; no causal link to Ollama changes was demonstrated. |
| `node tests/loops-independent.acceptance.mjs` | Isolated readiness | "Isolated readiness failed" at line 54 after 10 seconds. Frozen file list lines 13-18 omits `redis-admin.mjs` and `ollama-admin.mjs`, statically imported by `agent-command-server.mjs` lines 6-7; stderr is suppressed at line 49. Runner fixture is implicated, but Ollama-specific root cause is not proven. |
| Independent retest | Clear each failure on current artifacts | None after this disposition; failures remain unresolved. |

**Overall Test Specialist verdict: `TESTING FAILED`.** Do not promote focused Ollama checks to an overall PASS. The report recorded `node --test ollama-admin.test.mjs ollama-admin-server.test.mjs` 6/6 PASS, `node tests/ollama-admin.playwright.mjs` PASS, and `node --test redis-admin.test.mjs command-center-state.test.mjs agent-command-server.test.mjs` 29/29 PASS; these were not rerun in this follow-up. No full diagram/smoke or publication gates are claimed.

### Development Manager / Lead Developer disposition - 2026-11-07

No causal link was demonstrated between the refresh failure and Ollama changes in `administration.html:30-74` or `agent-command-server.mjs:7,24,976-983`; a timer race remains a hypothesis only. The isolated-runner fixture omission implicates the harness but does not establish an Ollama-specific defect. Raw stdout/stderr and tester environment were not retained.

A baseline attempt used an isolated temporary archive at pre-Ollama HEAD `7cb23c35514ff4ce765e6ab86ec6d9954e32505f`, but `agent-command-server.mjs:6` failed parsing with `SyntaxError: Unexpected token '<'` from a merge-conflict marker before test execution. `develop` lacks `tests/refresh-countdown.playwright.mjs`. Baseline comparison is unavailable; this is not a confirmed pre-existing blocker.

Read-only local Ollama: listener `127.0.0.1:11434`, PID `19012`; `/api/version` returned `0.40.15`, and `/api/tags` contained exact `qwen2.5:3b`. Executable path/command line were not exposed and are not independently confirmed.

Development Manager released the `administration.html` and `agent-command-server.mjs` reservation for a separate, independently approved Telegram/Outlook task. This is scheduling/file ownership only - not Test Specialist acceptance or proof baseline pass. Ollama remains **TESTING FAILED**. No post-disposition rerun, code fix, changed application path, restart, commit, branch change, PR, or release occurred. Details and traceability: [[workflows/loops/ollama-admin-gui-20261107|run record]].

## Branch, PR, release and rollback plan

- Repository: `ictnet-solutions/stoiq`.
- Actual working branch at inspection: `feature/3-agent-promotion-fleet-expansion`; this is an existing dirty branch, not created for this task.
- HEAD metadata: `7cb23c35514ff4ce765e6ab86ec6d9954e32505f`; modified files are dirty bytes, so this is not a tested commit or accepted remote SHA.
- Policy source for a future feature branch: `develop`; actual `develop` branch-point SHA was not established here.
- Proposed future branch: `feature/<issue-number>-ollama-admin-gui` from `develop`; issue number/branch creation pending and not authorized by this documentation assignment.
- Feature PR target: `develop`, only after independent exact-artifact/commit Test Specialist PASS, required review and CI, and explicit authorization. No feature PR exists.
- No release candidate/full smoke PASS; no Test Specialist and Platform Manager release-readiness sign-offs; no release PR `develop` -> `master`; no verified master merge SHA, new tag/target SHA, release URL or release notes. No publication authorization.
- Rollback owner: Lead Developer. If future runtime integration fails, disable/remove adapter consumption before any generation/cache activation, retain the current settings/probe flow, and restore only specifically approved changed files. No rollback operation was requested or performed.

## Documentation and follow-up

- User/technical guide: [docs/ollama-administration.md](../../../../docs/ollama-administration.md).
- Run/test report and hashes: [[workflows/loops/ollama-admin-gui-20261107|run record]].
- MOC: [[Workflows]].
- Lead Developer keeps parent task open/blocked pending test decision and independent retest. Verify frozen harness readiness/stderr and route the unrelated countdown race for diagnosis; do not silently close either failure. Ask Research Analyst through coordinator to verify any later adapter contract. Runtime integration must be separately approved.
