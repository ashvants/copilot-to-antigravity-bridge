---
title: "Issue #47 — PostgreSQL connection-verification diagnostics"
type: issue-specification
owner: "documentation-analyst"
status: "OPEN; implementation candidate uncommitted; exact-SHA acceptance blocked"
github_issue: 47
source_paths:
  - "https://github.com/ictnet-solutions/stoiq/issues/47 — title/state/scope and top-level issue evidence supplied 2026-12-16"
  - "Lead Developer assignment and manifest revision 2: requestId issue-47-postgresql-20261216; taskId issue-47-wiki-record; live /api/events message 0e88dccf-0e04-49e9-a3ef-a6271401d50e"
  - "Lead Developer implementation manifest revision 1: live /api/events message dd752431-8c3d-4692-91fb-b398d30daed3"
  - "Lead Developer source reconciliation: requestId issue-47-postgresql-20261216; taskId issue-47-issue-source-reconcile; manifest revision 4"
  - "Independent Test Specialist result: live /api/events message 63ae0d50-126b-4bd6-aa72-92e0b754a4df; taskId issue-47-independent-test"
  - "Developer implementation return: taskId issue-47-diagnostic-implementation; synchronous supported-agent result"
  - ".github/instructions/branch-release-policy.instructions.md (read-only)"
  - ".github/skills/code-develop-loop/references/issue-specification.md (read-only template)"
related:
  - "[[workflows/loops/issue-47-postgresql-diagnostics-20261216|Issue #47 run record — 2026-12-16]]"
  - "[[workflows/Workflows|Issue #47 workflow MOC]]"
created: 2026-12-16
updated: 2026-12-16
---

# Issue #47 — PostgreSQL connection-verification diagnostics

## Scope and evidence

- GitHub issue [#47](https://github.com/ictnet-solutions/stoiq/issues/47), “Diagnose PostgreSQL connection-verification failures without weakening TLS”: **OPEN**, top-level, no labels. `gh issue view` confirmed the issue body and acceptance criteria; the REST parent lookup returned 404 (“No parent issue found”), with zero reported sub-issues/dependencies.
- Scope: distinguish safe, known connection-verification failure categories without weakening TLS or exposing raw failures/connection identifiers. The actual initiating root cause remains unknown.
- The user authorized minimal remediation for the issue and separately authorized only native issue-branch creation and a dedicated local worktree. That authority does not include commit, push, PR, merge, deployment, other GitHub changes, or infrastructure changes.

## Acceptance criteria from the verified GitHub issue body

- [ ] CA syntax/format checking remains distinct from actual trust-chain and hostname verification; format-only checks never imply trust or a successful connection.
- [ ] Established DNS/network, TLS-chain, TLS-hostname, authentication, driver/protocol, and other/configuration failures receive distinct results; unknown or unverified causes remain explicitly unknown/not tested.
- [ ] Success is reported only after the driver confirms connectivity with configured `verify-full` chain and hostname checks enabled and passed; there is no fallback, retry, or suggestion to disable verification.
- [ ] Failure guidance is actionable and sanitized, excluding credentials, tokens, connection strings, SQL, certificate contents, endpoint/database/account identifiers, and unsafe raw driver details from responses and logs.
- [ ] Isolated tests cover each listed category, unknown failures, a format-valid but untrusted CA chain, hostname mismatch, and successful `verify-full`, with classification and sensitive-detail assertions.
- [ ] Tests use mocks or isolated local fixtures and do not connect to a real database, production, or shared infrastructure or cause external infrastructure changes.

## Recorded candidate and implementation report

- Repository: `ictnet-solutions/stoiq`.
- Top-level source branch: `develop`; supplied `origin/develop` source SHA / branch point: `1fa9d59d8e9a2667957f60be0def628a011a41a3`.
- Proposed and natively linked feature branch: `issue-47-postgresql-diagnostics`; independent feature PR target: `develop`.
- Dedicated workspace: `C:\Users\user\Documents\development\stoiq-development\code-development-branches\issue-47-postgresql-diagnostics`.
- Manifest revision 1 owner: Developer; reviewer: Lead Developer. Manifest revision 2 assigns this wiki-only stream to Documentation Analyst. There are no stated workstream dependencies.
- Developer-reported changes: separates DNS (`ENOTFOUND`, `EAI_AGAIN`) from network errors; adds safe protocol (`08P01`) and database-not-found (`3D000`) diagnostics; keeps unknown failures sanitized; removes host/port/database identifiers from success output; retains `verify-full` success gating; documents format-only CA checking separately. No original root cause was established.
- Exact revision-1 implementation paths, reserved from this Documentation Analyst:
  - `administration.html`
  - `docs/postgres-admin-console.md`
  - `postgres-admin-ui.test.mjs`
  - `postgres-admin.mjs`
  - `postgres-admin.test.mjs`

## Test and review evidence

- Developer reported `node --test postgres-admin.test.mjs postgres-admin-ui.test.mjs` passed.
- Independent Test Specialist result: focused command `node --test postgres-admin.test.mjs postgres-admin-ui.test.mjs` **PASS**, 36 passed, 0 failed, 0 skipped; `git diff --check` **PASS**. Fixture/mock test-call review found no real database/network requests or infrastructure mutations. The result is recorded in live command-center message `63ae0d50-126b-4bd6-aa72-92e0b754a4df`.
- Independent exact-candidate sign-off: **BLOCKED**. The tested candidate was a dirty working tree, not a commit identified by SHA. The branch HEAD remains the source SHA and does not identify those five modifications.
- Lead Developer reviewed the exact five-path implementation diff directly. No blocking issue was identified in the allowlisted diagnostics, unknown handling, TLS success gating, or removal of connection identifiers from the success response. This is a scoped review of the uncommitted diff, not exact-SHA approval. A separate Senior Developer review has not been recorded.
- The Developer result included the same requestId/taskId and completion evidence; a distinct pre-edit ownership acknowledgment was not separately surfaced.
- Not run: real PostgreSQL driver/server or TLS chain/hostname validation, browser/Playwright validation, full smoke, CI, PR, merge, deployment, or release.
- No real PostgreSQL connection/protocol attempt is evidenced. A separate earlier coordinator event reported DNS resolution and a bare TCP connect to an unverified local listener, with no protocol data; it did not establish PostgreSQL, TLS trust, hostname verification, or authentication. Keep this limited probe distinct from a PostgreSQL connection test. The actual failure root cause remains unknown.

## Branch, review, and delivery plan

- Source branch: `develop`, source SHA above. Feature branch: `issue-47-postgresql-diagnostics`. PR target: `develop` (top-level issue policy).
- Native GitHub Development branch linkage and branch-point evidence were supplied and attributed to the Lead Developer assignment; direct local inspection in the assigned worktree confirmed the branch name and starting HEAD. See the run record for observed worktree state.
- Lead Developer is the named reviewer in the manifest. Independent Test Specialist must test the exact stable candidate SHA before any feature PR approval. A changed candidate needs retest.
- No PR/merge/deployment authority or completion is implied. No commit, push, PR, merge, deployment, or release is recorded.

## Test, documentation, and rollback plans

- Retest after the authorized integration owner creates an identifiable committed candidate: rerun the focused isolated test command and `git diff --check` on that exact SHA; request independent exact-SHA verdict.
- Keep any additional driver/server, trust-chain, and hostname tests isolated and authorized; do not use production/shared infrastructure or weaken TLS.
- Complete full smoke, CI, review, PR, merge, deployment, and release only under their separate authorization and evidence gates; none is claimed here.
- Keep the documentation and UI explanation aligned with observed safe diagnostics and their limits. Do not disclose raw errors or runtime connection settings.
- If an implementation regression is found, the implementation owner should revert only the reviewed Issue #47 change on its feature branch and rerun checks. Do not alter TLS verification settings or unrelated files as rollback.

## Risks and open gaps

- Exact-candidate acceptance is blocked until there is a stable commit SHA and independent retest.
- Real driver/server/TLS chain/hostname behavior and full smoke/CI remain unverified.
- Root cause is unknown; no live PostgreSQL verification was performed.

See [[workflows/loops/issue-47-postgresql-diagnostics-20261216|the linked run record]] for event, worktree, validation, and next-owner trace; both pages are listed in the [[workflows/Workflows|Issue #47 workflow MOC]].
