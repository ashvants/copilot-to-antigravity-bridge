---
title: "Issue #8 Vault CurrentUser bootstrap and approved fleet alignment"
type: issue-specification
status: open; pre-commit snapshot dated 2026-11-25: independent verdict TESTING FAILED on 6245dc8afbfd9b48ba0fbcb52ebbbce2010b4b7c (synthetic LOCALAPPDATA=.); updated focused results on uncommitted corrected bytes: admin-auth 14/14, vault-bootstrap 24 passed / 2 skipped; full smoke BLOCKED; no independent acceptance of the default-root correction was established at that time
source_paths:
  - "https://github.com/ictnet-solutions/stoiq/issues/8"
  - "https://github.com/ictnet-solutions/stoiq/issues/7"
  - "https://github.com/ictnet-solutions/stoiq/actions/runs/44855779517"
  - ".github/instructions/branch-release-policy.instructions.md"
  - ".github/skills/code-develop-loop/references/diagram-contract.md"
  - ".github/skills/code-develop-loop/SKILL.md"
  - ".github/skills/code-develop-loop/scripts/Send-LoopReport.ps1"
  - ".github/skills/code-develop-loop/scripts/Test-LoopReport.ps1"
  - "vault-bootstrap.ps1"
  - "vault-bootstrap-bridge.mjs"
  - "tests/vault-bootstrap.test.ps1"
  - "vault-bootstrap-bridge.test.mjs"
  - ".github/workflows/vault-bootstrap-ci.yml"
  - "agent-command-server.mjs"
  - "server-tls.mjs"
  - "agent-command-server.test.mjs"
  - "start.sh"
  - "bridge-setup.mjs"
  - "vault-bootstrap.mjs"
  - "tests/start-launcher.test.mjs"
  - "tests/vault-bootstrap.test.mjs"
  - "tests/vault-bootstrap-api.test.mjs"
  - "tests/vault-bootstrap-integration.test.mjs"
  - "tests/vault-bootstrap.playwright.mjs"
  - "docs/vault-bootstrap.md"
  - "Brain/wiki/workflows/loops/issue-8-clean-bootstrap-20261124.md"
related:
  - "[[workflows/loops/issue-8-clean-bootstrap-20261124]]"
  - "[[Workflows]]"
created: 2026-11-24
updated: 2026-11-25
---

# Issue #8 — Vault CurrentUser bootstrap and approved fleet alignment

Source: Issue #8, read by Lead Developer; reported state **OPEN**, updated `2026-11-23T23:41:09Z`; existing label `enhancement`. This specification records that source decision and supplied evidence. It does not claim independent GitHub verification or a recorded final Research Analyst approval. Research-approval provenance not supplied remains a gap; ask Research Analyst for source verification through Lead Developer.

## Decision, scope and boundaries

- Current Issue #8 decision: `consumer_choice=separate`. Gate 1 requires same-account/profile restart decryption and recovery, **not** production runtime consumption.
- [Issue #7](https://github.com/ictnet-solutions/stoiq/issues/7) remains reported **OPEN** and owns the production KV v2 consumer, AppRole authentication, health probe, CRUD/retention and outage behavior. Issue #8 has no production Vault consumer and no live Vault access.
- Validation is `local_only`: synthetic fixtures or mocks, no live Vault. No plaintext fallback.
- Preserve the approved DACL exactly on the store file and directory: CurrentUser **Modify**; LocalSystem and built-in Administrators **Full Control**.
- Issue #8 scope is local bootstrap validation, DPAPI CurrentUser persistence and same-profile recovery only. Earlier approved fleet-alignment changes are delivery history, not production Vault consumption. No Vault network/authentication, credential readback by application runtime, worker activation, service/shared Redis mutation, or Issue #5/#6/#7 changes.
- Issue-derived label: `enhancement`. No GitHub issue edit/creation or issue closure is authorized here.
- Historical wording that made a production runtime consumer an Issue #8 blocker is superseded by the dated `consumer_choice=separate` decision. Retain it only as historical context, not current guidance.

## Branch, paths and publication boundary

- Repository policy: source branch `develop`; proposed feature branch `feature/8-clean-bootstrap-20261124-a`; independent feature PR target `develop`.
- Source/branchpoint: `develop` at `8d449ba0954ea37cd84b7900d49505948076f6d5`. Locally verified candidate HEAD is `072158f28bfffa00d50e47ebf3e76055ccb860d7`, parent `1cab2ddf9c7b08fc8ce0e8ec63a10e4564dc7d8c`; Lead previously reported local and remote branch heads matching at that time. Branch/independent PR target remains `feature/8-clean-bootstrap-20261124-a` → `develop`. Remote head was not verified in this task.
- The prior 22-path candidate tally and dirty-worktree count below describe the earlier `1cab2ddf9c7b08fc8ce0e8ec63a10e4564dc7d8c` checkpoint only; they are not asserted as the latest Test Specialist run's full path audit. Preserve and exclude the out-of-scope dirty `.github/agents/lead-developer.agent.md`. Final selective diff/staging audit remains pending.
- Documentation authorization covers four pages: this issue spec, the run record, Workflows MOC and `docs/vault-bootstrap.md`. The prior `1cab2dd...` review counted them within its reported 22-path total; that tally is historical, not a current-head audit. The pre-existing dirty `.github/agents/lead-developer.agent.md` is outside the Issue #8 13-path allowlist: preserve it, exclude it from the candidate. Do not stage unreviewed paths.
- Candidate commit `072158f28bfffa00d50e47ebf3e76055ccb860d7` contains the earlier documentation follow-up; its old uncommitted wording was historical, not current. This DOC-STALE correction is a separate dirty worktree change. Any resulting commit creates a new head and requires a fresh clean exact-head retest; no future SHA or later-head pass is claimed.

## Acceptance criteria and evidence state

The coordinator supplied the direct Test Specialist result for task `issue-8-resume-independent-smoke-20261124`. The original full report and live events were not available to this Documentation Analyst; this is not Documentation Analyst test execution. The earlier Development Manager relay is separate historical evidence, not the current direct-result summary.

### Direct Test Specialist result supplied by coordinator — 2026-11-24

- Exact SHA `072158f28bfffa00d50e47ebf3e76055ccb860d7`: **TESTING FAILED, 3 PASS / 1 FAIL / 4 BLOCKED**.
- Candidate/base Loops API failure at `tests/loops-api.test.mjs:92`; Windows alternate-identity check blocked. Actual ordered handoffs and full smoke blocked; exact CI/PR state not tested.
- `DOC-STALE`: candidate documentation described the prior SHA and an uncommitted follow-up already present in `072158f...`. This local correction addresses that claim, not the test failure or blocked checks. No independent retest or acceptance is claimed.

The prior exact-SHA retest at `1cab2ddf9c7b08fc8ce0e8ec63a10e4564dc7d8c` reported **5 PASS / 1 FAIL / 2 BLOCKED**. That is superseded for current status by the newer result at `072158f28bfffa00d50e47ebf3e76055ccb860d7`; retain it only as historical provenance. The earlier report described a clean isolated checkout before/after, 22 candidate paths, an unrefreshed local remote-tracking ref, Windows PowerShell 5.1, Node 24.21.0, npm 11.19.0, Git 2.56.0, and no retained artifacts. Do not transfer those details to the newer run.

### Earlier Test Specialist result relayed by Development Manager — historical

- Exact SHA: `072158f28bfffa00d50e47ebf3e76055ccb860d7`, parent `1cab2ddf9c7b08fc8ce0e8ec63a10e4564dc7d8c`. At the 2026-11-24 record time, Development Manager says Test Specialist ran the clean remote SHA; Lead verified it as both local and remote feature-branch head at that time.
- Verdict: **TESTING FAILED: 2 PASS / 2 FAIL / 4 BLOCKED**. The relay did not include a complete command list, all test counts, criterion-by-criterion mapping, artifacts or a separate Test Specialist acknowledgment. Do not infer missing diagnostics or acceptance passes.
- Relayed environment: Windows PowerShell 5.1, Node 24.21.0, npm 11.19.0.
- Relayed results: `npm test` and standalone `tests/loops-api.test.mjs` exit 1 at line 92, reported unchanged/out-of-scope; bridge **11/11**; bootstrap **18 passed / 1 blocked**; reporting **125**; isolated technical smoke exit **0**, but full smoke is not established.
- Development Manager reports the prior documentation contained stale candidate-state claims; this follow-up reconciles their current status locally. Actual handoffs and failure/retest ordering remain unverified. No complete smoke evidence or current candidate CI result was supplied.
- The prior 1cab SHA verdict **5 PASS / 1 FAIL / 2 BLOCKED** is superseded for present status. It remains history, not current acceptance evidence.
- The Test Specialist acknowledgment was not returned separately. Request the full command/test report and same-ID acknowledgment through the coordinator; do not claim either has been received.

| Criterion | Current status and testable completion evidence |
| --- | --- |
| **AC-01 Scope / inventory** | **Pending.** Latest relay does not include a complete path audit. Lead must verify the final allowlist and exclude the dirty `.github/agents/lead-developer.agent.md`. |
| **AC-02 Bootstrap and bridge** | Bridge **11/11**, attributed to the latest Development Manager relay. This does not establish Vault access or production reader behavior. |
| **AC-03 DACL / restart recovery** | Bootstrap **18 passed / 1 blocked**, attributed to the latest relay; exact command and per-test breakdown were not supplied. Do not infer which criterion passed. |
| **AC-04 Approved path compliance** | **Pending.** Verify the latest final diff/staging against the approved path allowlist; the earlier 22-path total is historical, not a current audit. Preserve the out-of-scope dirty path and exclude all unrelated changes. |
| **AC-05 Fleet parent-map regression** | **Not reported for latest SHA.** The earlier `npm run test:server` **27/27** result applies only to SHA `1cab2ddf9c7b08fc8ce0e8ec63a10e4564dc7d8c`. Obtain exact current-head command/result. |
| **AC-06 Ordered tool smoke** | **BLOCKED / not established.** Latest relay says isolated technical smoke exited 0 but full smoke is not established; actual handoffs remain unverified. Do not claim full smoke PASS. |
| **AC-07 Candidate acceptance / CI / publication** | Coordinator-supplied direct Tester result: **TESTING FAILED: 3 PASS / 1 FAIL / 4 BLOCKED** at `072158f28bfffa00d50e47ebf3e76055ccb860d7`; candidate/base Loops API failure at line 92. Exact CI/PR state not tested. Not PR-eligible; no acceptance or publication claimed. |
| **AC-08 Documentation / traceability** | Earlier follow-up is in commit `072158f...`; this separate DOC-STALE correction is local and dirty. Any resulting commit requires exact-new-head retest. No future SHA or remote wiki/event persistence is claimed. |

The 1cab-SHA report's detailed commands and limitations are retained above as historical evidence only. They are not a complete diagnostic report for the latest SHA.

Earlier Lead-supplied broad local-suite detail remains historical: after `npm ci`, the full suite passed import 5/5, state 4/4, server 27/27, diagram API 3/3, browser `routeParity PASS`, and executor 30/30 before failing at the same unchanged `loops-api` assertion. Later independent/fixes/remaining Playwright suites were not reached. Overall tests/full smoke are not PASS.

### Reporting transport fix

Lead reports completed Developer task `issue-8-reporting-transport-consistency`, owner `developer`, under parent requestId `issue-8-delivery-2026-11-23`. Its approved changed paths are `.github/skills/code-develop-loop/scripts/Send-LoopReport.ps1`, `.github/skills/code-develop-loop/scripts/Test-LoopReport.ps1`, and `.github/skills/code-develop-loop/SKILL.md`. Before the fix, fleet policy required HTTPS while reporter and skill used HTTP. Local server source uses `createLoopbackHttpsServer` and logs `https://localhost:<port>/`; the fix aligns both reporter endpoints and mock/skill documentation with `https://localhost:4173`, without TLS verification bypass or redirects.

Developer reports **125 contract checks PASS**, no network writes, scoped `git diff --check` PASS, and zero `http://localhost:4173` matches in the three paths. Lead independently reran the same 125 checks: **PASS**. Developer's actual HTTPS prompt, working lifecycle, message and terminal lifecycle POSTs each failed `Unable to connect to the remote server`; no event/message persistence or receipt is claimed. This does not establish AC-06, supported handoffs, or Tester acceptance. The linked run record documents the separate Documentation Analyst task and reporting limitation.

## Review, historical hosted evidence and risks

- Senior Developer completed actual read-only task `issue-8-bootstrap-scoped-review`: no definite in-scope implementation defect. Review noted a **medium hypothetical** reparse TOCTOU window at `vault-bootstrap.ps1:93–111` (not confirmed exploitable) and a **low test gap**: the store-entry link fixture is a junction, not a file symlink. Identity/profile tests remain blocked. Review was source-only; no tests were run by that reviewer.
- Historical hosted run [44855779517](https://github.com/ictnet-solutions/stoiq/actions/runs/44855779517), job `136697535846`, SHA `35de9f87db9a44b940b9361b0f031ad3a15e6f37`: six PowerShell child fixtures timed out at about 10 seconds, then SIGTERM with empty output. Root cause remains **unverified**. Do not infer the unrelated repository `npm test` failure as the hosted child-timeout cause; no timeout increase or hosted root-cause claim is supported.
- Production reader/caller is not in Issue #8 scope. Test verifier `Unprotect` is test-only. No application reader or live Vault behavior is established.
- PR #10 was previously reported **OPEN/CONFLICTING** at `35de9f87db9a44b940b9361b0f031ad3a15e6f37`; leave it untouched. Exact current PR state was not tested.

## Approach, tests, documentation and rollback

- **Approach:** preserve the approved local-only design and exact DACL; inspect and stage only approved paths; use synthetic fixtures; keep current scope separate from Issue #7. Do not broaden reviewed paths or fix unrelated tests.
- **Test plan:** run the changed-surface bridge, PowerShell and server checks; complete final allowlist/staging audit; run repository tests and document failures; require exact-final-SHA independent Test Specialist validation, replacement workflow/CI, and actual ordered smoke before acceptance. Alternate-identity/profile evidence needs a suitable test environment.
- **Documentation plan:** keep this issue spec, linked run record, Workflows MOC and `docs/vault-bootstrap.md` consistent. Preserve raw sources unchanged. Never present these notes as an operator runbook or claim remote persistence.
- **Rollback:** documentation-only rollback is a selective revert of these authorized documentation edits under Lead Developer coordination. For implementation recovery, fail closed and retain the validated protected store; never substitute or restore plaintext. No live Vault rollback is applicable or authorized.

## Branch/release traceability gates

The feature PR target is `develop` from `feature/8-clean-bootstrap-20261124-a`. The coordinator-supplied direct Tester result for `072158f28bfffa00d50e47ebf3e76055ccb860d7` is **TESTING FAILED: 3 PASS / 1 FAIL / 4 BLOCKED**; full smoke is blocked and the candidate is not PR-eligible. Any commit of this separate correction requires a clean exact-new-head retest; no later-SHA verdict is claimed. Exact CI/PR state was not tested. Release is separate: require full smoke PASS and explicit Tester and Platform Manager sign-offs on the same candidate SHA before any authorized release PR `develop` → `master`; then record verified merge SHA, new tag/target SHA, release URL and notes. None is claimed.

See [[workflows/loops/issue-8-clean-bootstrap-20261124|run record]], [[Workflows|workflow MOC]] and [bootstrap implementation notes](../../../../docs/vault-bootstrap.md).

## Approved passphrase redesign addendum — 2026-11-24

This is the approved revised specification for the Issue #8 local encrypted store and takes precedence over the earlier DPAPI/CurrentUser and fixed-DACL design language above. The former design is retained as historical context only, not as the approved target or proof of the new design.

- Scope storage to the current user's application-data root (for example, `%LOCALAPPDATA%\Stoiq\...` on Windows; `$XDG_DATA_HOME/stoiq/...` on POSIX, falling back to `$HOME/.local/share/stoiq/...`). Keep files out of the checkout and shared/system-wide locations.
- On POSIX, use directory mode `0700` and file mode `0600` where supported. On Windows, rely on the inherited user ACL for the per-user app-data location. Node.js `chmod` must not be represented as enforcing or verifying a Windows DACL.
- Primary protection is Argon2id passphrase-based key derivation plus AES-GCM authenticated encryption. Never store or log the passphrase or derived key. No unstated KDF parameters, format, or rotation behavior is asserted here.
- Filesystem permissions are defense in depth. Residual filesystem races remain possible (including path replacement, symlink/reparse-point changes, and validation/use races); do not claim the design eliminates them.
- **Actual implementation is incomplete relative to this approval.** The inspected `vault-bootstrap.ps1` still uses Windows DPAPI `CurrentUser`, writes `vault-bootstrap.dpapi`, and sets/checks explicit ACLs; its Node bridge invokes that Windows-only script. No passphrase-based Argon2id/AES-GCM vault-store implementation was found in these paths. Existing DPAPI tests and prior DPAPI evidence do not demonstrate the approved redesign. No production reader, runtime credential consumption, or Vault access is established.
- **Issue #7 boundary unchanged:** Issue #7 owns the production KV v2 consumer, AppRole authentication, health probe, CRUD/retention, and outage behavior. This Issue #8 specification remains local-only, uses only synthetic fixtures/mocks, and does not authorize live Vault access, runtime integration, or plaintext fallback.

## Current worktree correction — 2026-11-24

The preceding addendum's implementation-status statement is stale. In this candidate worktree, uncommitted `vault-bootstrap.mjs` provides a local API using `@node-rs/argon2` Argon2id (19,456 KiB memory, time cost 2, parallelism 1) and AES-256-GCM; `vault-bootstrap.ps1` and `vault-bootstrap-bridge.mjs` are removed. This is implementation under review, **not accepted**: known protector filesystem-error, concurrency and test defects remain under repair. No platform or CI pass is established.

POSIX modes `0700`/`0600` apply where supported; Windows relies on inherited per-user ACLs, not Node `chmod` enforcement or verification. Path races remain, and JavaScript immutable strings cannot reliably be cleared. Legacy credentials must be re-entered; verify the new store before deleting the legacy store. No real credentials, Vault calls, release, or production consumer are established; Issue #7 owns the network consumer.
## Later dirty-artifact test evidence — 2026-11-24

This dated snapshot supersedes preceding descriptions of the then-current uncommitted worktree only. It does not erase historical evidence or establish exact-commit acceptance. Coordinator/owner: Lead Developer / Documentation Analyst (`documentation-analyst`); requestId `issue-8-delivery-2026-11-23`; taskId `issue-8-passphrase-redesign-20261124`.

The reported uncommitted implementation uses Argon2id defaults 19,456 KiB memory, t=2, p=1 and AES-256-GCM; its admin/API is write-only. Legacy credentials require re-entry, then new-store verification before safe legacy-store removal. No live Vault is used; Issue #7 owns the network consumer. Storage remains local-only.

Independent Test Specialist evidence relayed by the coordinator validates dirty working-tree artifact bytes only, not HEAD `072158f28bfffa00d50e47ebf3e76055ccb860d7`, which excludes those changes. Environment: Windows 10.0.22000, Node v24.21.0. Results: 19 passed / 0 failed / 2 skipped POSIX tests; synthetic UI passed with mock API; `npm run test:server` 28/28; helper 125 mocked checks. Real local API integration is included in the 19-test result. This is not exact-HEAD acceptance.

Unverified or blocked: no native macOS/Linux evidence; interruption tests exercise thrown exceptions, not machine crashes; no full smoke. Residual filesystem races remain. Node `chmod` does not enforce Windows inherited ACLs; JavaScript string erasure is not guaranteed; stale-lock removal requires operator confirmation that no writer is active. Server regression history: 27/28, then isolated retry pass, then later Tester 28/28; no proven baseline. `localhost:4173` reporting was connection-refused; no lifecycle persistence. No CI, PR, merge, release or deployment is claimed. Source `develop`; feature branch `feature/8-clean-bootstrap-20261124-a`; independent PR target `develop`. No separate MOC edit; existing `[[Workflows]]` entry links this specification, run record and implementation notes.

## Current passphrase-recovery status — 2026-11-24

This dated update supersedes earlier current-status statements above that described same-profile DPAPI recovery, explicit identity validation, or the absence of a passphrase store. Those DPAPI implementation and identity-test results remain historical evidence only. The earlier 19-pass/2-skip dirty-artifact report is also retained as a separate historical run and is not combined with this later Lead Developer report. The current reviewed worktree snapshot reports a protected local store that supports recovery of a copied record using its passphrase; it is not tied to Windows DPAPI identity. Issue #7 still owns the production network consumer and runtime Vault behavior.

- `start.sh` no longer has the Linux/macOS platform guard. TLS certificate and key environment variables remain required for server startup; removal of that guard does not configure or generate certificates.
- `vault-bootstrap.mjs` stores bounded Argon2id parameters and provides an in-process `load(passphrase)` that returns the AppRole pair to a trusted caller. The Admin API/UI do not expose credential readback. The reported implementation remains local-only.
- **Lead Developer-reported test evidence** applies to dirty working-tree artifacts, not HEAD `072158f28bfffa00d50e47ebf3e76055ccb860d7`; tested artifact hashes were not supplied. On Windows with Node 24, protector/API/real-integration tests reported **22 passed, 2 POSIX skips**. The combined run also skipped the launcher test because a shell was not on `PATH`; an explicit Git-shell rerun reported launcher **3 passed**. Server tests reported **28/28**; synthetic browser testing and scoped diff check reported PASS. This is relayed evidence, not testing by the Documentation Analyst and not exact-head independent acceptance.
- Native macOS/Linux testing, full smoke, and independent acceptance of an exact current commit remain unestablished. No actual Vault, account, configuration, certificate generation, or remote runner was used. No release or deployment is claimed.

Source paths: `start.sh`, `bridge-setup.mjs`, `vault-bootstrap.mjs`, `server-tls.mjs`, `agent-command-server.mjs`, `tests/start-launcher.test.mjs`, `tests/vault-bootstrap.test.mjs`, `tests/vault-bootstrap-api.test.mjs`, `tests/vault-bootstrap-integration.test.mjs`, `tests/vault-bootstrap.playwright.mjs`, and `agent-command-server.test.mjs`. Test counts and run conditions are attributed to the Lead Developer report supplied with requestId `issue-8-delivery-2026-11-23`, taskId `issue-8-passphrase-redesign-20261124`; no retained report artifact or live event receipt was available. See [[workflows/loops/issue-8-clean-bootstrap-20261124|run record]] and [[Workflows|workflow MOC]].

## Test-scope clarification — 2026-11-24

Per the user's clarification, native macOS/Linux test execution is out of scope and must never be included as a required full-smoke criterion. Missing macOS/Linux test results do not block a smoke PASS or Issue #8 acceptance. Report platform behavior as unverified; this scope exclusion is not evidence that those platforms were tested. All other applicable smoke criteria, including actual ordered fleet handoffs, remain in force.