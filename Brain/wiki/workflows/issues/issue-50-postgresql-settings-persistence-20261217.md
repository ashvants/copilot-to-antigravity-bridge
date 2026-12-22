---
title: "Issue #50 — PostgreSQL settings persistence scope"
type: issue-specification
owner: "documentation-analyst"
status: "PR #52 merged into develop at 6fd2fa11e2a107feeb90f5b6662088c5e994f4d3; Issue #50 remains OPEN; prior exact-SHA Test Specialist evidence at d9d238ff21f183c612c9c81a1ca25c4326632649 is UNVERIFIED; documentation changes are separate from PR #52; no release"
github_issue: 50
source_paths:
  - "Parent requestId issue-50-delivery-20261217; taskId issue-50-postgres-settings-doc-spec"
  - "Lead Developer assignment requestId issue-50-delivery-20261217; taskId issue-50-settings-documentation-20261217; manifest revision 13"
  - "Lead Developer final documentation assignment requestId issue-50-delivery-20261217; taskId issue-50-doc-final-update-20261217; manifest revision 15"
  - "Lead Developer documentation defect correction requestId issue-50-delivery-20261217; taskId issue-50-doc-record-correction-20261217; manifest revision 16"
  - "Development Manager documentation assignment requestId issue-50-delivery-20261217; taskId issue-50-persistence-defect-documentation"
  - "Lead Developer delivery update: Developer Agent 1 implementation manifest r1; candidate d9d238ff21f183c612c9c81a1ca25c4326632649; PR #52 to develop"
  - "Prior coordinator-relayed Test Specialist evidence at d9d238ff21f183c612c9c81a1ca25c4326632649 is UNVERIFIED; no PASS is established"
  - "Test Specialist taskId issue-50-test-disposition-20261217; prior verdict evidence is UNVERIFIED"
  - "Research Analyst taskId issue-50-postgres-settings-research; recommendation APPROVED WITH CHANGES"
  - "Platform Manager final operational research decision APPROVED 2026-12-17; conditions incorporated"
  - "Earlier record attributes exact application-scope approval to CEO; primary decision artifact unavailable in this documentation task"
  - "Historical pre-merge status report: Issue #50 OPEN; PR #52 OPEN to develop; superseded by the post-merge status below"
  - "administration.html:117-152,919-990"
  - "postgres-admin.mjs:244-282,289-345,378-405,433-465"
  - "agent-command-server.mjs:813-818,1651-1661"
  - "postgres-admin.test.mjs:232-256"
  - "docs/postgres-admin-console.md:31-47"
related:
  - "[[workflows/loops/issue-50-postgresql-settings-persistence-20261217|Issue #50 PostgreSQL settings persistence run record]]"
  - "[[index/Workflows|Workflows]]"
  - "[[PostgreSQL Administration]]"
created: 2026-12-17
updated: 2026-12-17
---

# Issue #50 — PostgreSQL settings persistence scope

## Scope and approval

Issue [#50](https://github.com/ictnet-solutions/stoiq/issues/50) remains OPEN. PR [#52](https://github.com/ictnet-solutions/stoiq/pull/52) merged into `develop` at `6fd2fa11e2a107feeb90f5b6662088c5e994f4d3` on 2026-12-17. This page records only the added approved PostgreSQL settings-persistence feature; it creates no new GitHub issue.

## Post-merge status — 2026-12-17

- GitHub currently reports PR #52 merged at `6fd2fa11e2a107feeb90f5b6662088c5e994f4d3`; the original feature head was `d9d238ff21f183c612c9c81a1ca25c4326632649`, base `develop` at `11eefb5c35c424c79aa7a5c06cf328a021dc3f88`. Its four reported CI checks completed successfully: `classify`, `test`, and two synthetic bootstrap checks.
- The prior exact-SHA Test Specialist evidence at `d9d238ff21f183c612c9c81a1ca25c4326632649` is UNVERIFIED. Do not treat the earlier coordinator-relayed PASS claims or reported test counts as verified independent acceptance.
- The current issue query reports #50 OPEN with no comments. The issue's listed investigation and PostgreSQL-backed workflow acceptance items are not evidenced as completed by PR merge alone. The requester separately reports that PostgreSQL connection works and approved settings other than password persistence; this does not establish completion of every issue acceptance item.
- At this audit's 19:12 +11:00 start, the three documentation changes were separate, uncommitted, and not included in PR #52. This audit records them as separate work; any publication requires its own exact-SHA validation, review, CI, and PR. No documentation merge, issue closure, cleanup, release, or deployment is claimed in this snapshot.

Parent request: `issue-50-delivery-20261217`. Documentation task: `issue-50-postgres-settings-doc-spec`. Owner: Documentation Analyst.

Research recommendation task `issue-50-postgres-settings-research` was **APPROVED WITH CHANGES**. Platform Manager issued the final operational research decision **APPROVED** on 2026-12-17 with the conditions below. CEO approved the exact application scope.

On 2026-12-17 the Lead Developer supplied the delivery update under the same request, task `issue-50-settings-documentation-20261217`, manifest revision 13. The earlier approval statements are retained as supplied; the underlying decision events and research revision were not available for independent verification in this task.

## Earlier delivery snapshot — 2026-12-17 (candidate 27ed578)

The following status and scope text records the earlier evidence snapshot. Keep it as provenance. The later assignment update below reports a different candidate, test disposition, and scope details; no unsupported GitHub, approval, or publication status is inferred.

- Test Specialist returned **TESTING PASSED** at exact candidate `27ed5784435ca9a9b9b9aa7fa01dfc30b20f0fd8`, based on the existing issue-workspace fixture run: **70/70 passed**. This documentation correction did not rerun application tests.
- At the earlier 17:56 +11:00 checkpoint recorded in the linked run page, all four PR checks were reported **SUCCESS**: `classify`, `test`, and two synthetic bootstrap checks. The latest supplied CI state appears below and is **in progress**.
- At that earlier checkpoint, GitHub was recorded as PR [#52](https://github.com/ictnet-solutions/stoiq/pull/52) **OPEN**, remote head `27ed5784435ca9a9b9b9aa7fa01dfc30b20f0fd8`, base `develop` at `11eefb5c35c424c79aa7a5c06cf328a021dc3f88`; no merge. Issue [#50](https://github.com/ictnet-solutions/stoiq/issues/50) was recorded **OPEN**.
- Browser testing was not run because Chromium was unavailable. No full smoke, actual database connectivity test, deployment, or release was performed. This settings-only feature does **not** prove actual PostgreSQL connectivity.
- These two wiki pages remain untracked and uncommitted in the issue workspace; they are not included in PR #52's source commit.

## Requirements recorded in the earlier approval snapshot

- Persist only actual enabled PostgreSQL controls: host, port, database, username, TLS preference, and selected CA.
- Password is never persisted, returned, or logged. It is entered per test only.
- CA must be a validated public CA bundle.
- Persist only normalized canonical certificate PEM.
- Reject malformed or non-CA certificates, private keys, and extraneous data.
- Keep existing count and size caps.
- Ordinary saves retain the already saved CA.
- Replace or remove CA only through explicit replace or remove actions.
- Never claim that browser file input is repopulated after a page reload or restart.
- Atomic persistence and failures preserve prior settings.
- Preserve legacy-compatible settings.
- Reload/restart reconstruction must restore saved settings and the saved CA used for fixture tests.
- Certificate verification and verify-full must not auto-downgrade.
- Empty inputs and verify-full are accepted test cases, not scope expansion.

## Branch and source traceability

- Issue workspace branch: `issue-50-postgresql-connection-diagnostics`.
- Workspace: `C:\Users\user\Documents\development\stoiq-development\code-development-branches\issue-50-postgresql-connection-diagnostics`.
- Historical 2026-12-17 pre-sync evidence: supplied branch HEAD `4cc8a5a2849a06d77ad1dab12a4ec6d63f644987`, merge-base `076f40b`, and source `develop` `11eefb5c`; source sync and implementation were then pending.
- Source sync: merge commit `c6a053f234bc5bff87166350ebc20c6aafa9943f` has parents `18b29d732720a1ac6aa468ddecd00f847f1c4d6e` and source `develop` `11eefb5c35c424c79aa7a5c06cf328a021dc3f88`. Local Git confirms that source is an ancestor of the candidate. The original branch-point SHA is not established by this check.
- Actual feature branch: `issue-50-postgresql-connection-diagnostics`; local candidate commit: `27ed5784435ca9a9b9b9aa7fa01dfc30b20f0fd8`. Independent PR target: `develop`.
- Historical pre-push report, 2026-12-17: PR #52 was OPEN to `develop`, remote head not yet updated to candidate, and local remote-tracking ref was `c6a053f234bc5bff87166350ebc20c6aafa9943f`.
- Original final delivery update, 2026-12-17: Lead reported live-verified PR [#52](https://github.com/ictnet-solutions/stoiq/pull/52) OPEN, remote head `27ed5784435ca9a9b9b9aa7fa01dfc30b20f0fd8`, base `develop` at `11eefb5c35c424c79aa7a5c06cf328a021dc3f88`; no merge. Issue #50 remained OPEN as supplied. At that time Documentation Analyst did not independently query GitHub; the current query is recorded above.
- Native issue-branch linkage, actual original branch point, and labels remain unverified.

## Delivered candidate and local checks

The candidate implements the settings-only scope above: persistence and reconstruction of enabled settings and validated public CA; explicit CA replacement/removal; legacy compatibility and failure handling; no password persistence. The candidate changes `postgres-admin.mjs`, `postgres-admin.test.mjs`, `agent-command-server.test.mjs`, `administration.html`, and `postgres-admin-ui.test.mjs`. Git commit statistics confirm these five application paths; scope and behavior are recorded as delivered by Lead, not independently accepted.

Original delivery report: Lead reported at exact SHA `27ed5784435ca9a9b9b9aa7fa01dfc30b20f0fd8`: `node --test postgres-admin.test.mjs postgres-admin-ui.test.mjs agent-command-server.test.mjs` — **70 pass, 0 fail**; `git diff --check` — **pass**. Test Specialist task `issue-50-test-disposition-20261217` returned **TESTING PASSED** at that SHA based on the existing 70/70 fixture-only issue-workspace run. Browser testing was not run: Chromium unavailable. At that earlier checkpoint, Lead reported four CI checks **SUCCESS**: `classify`, `test`, and two synthetic bootstrap jobs. Documentation Analyst had not rerun tests or independently queried CI at that time. The later CI state is recorded above. No actual PostgreSQL connection success is claimed.

## Test plan

Run only fixture/test environments with fixture credentials and certificates. Do not use real database/network access or a real user file.

- Reload and restart reconstruction: saved host, port, database, username, TLS preference, and canonical CA are reconstructed.
- Saved CA is used for fixture test connection.
- Explicit replace and remove behavior.
- Ordinary save retains the saved CA.
- Malformed certificates, non-CA certificates, private keys, and extraneous input return rejection.
- Password is absent from persistence, API response, and logs.
- Legacy settings migrate safely without losing compatibility.
- Persistence failure preserves prior settings.
- Empty input behavior is rejected or handled according to existing controls; no secret or settings is inferred.
- Verify-full remains enforceable and never auto-downgrades.
- Count and size caps remain effective.

## Documentation and implementation boundaries

No application files, database migration, `postgres-admin-settings.json`, other settings, deployment, or restart are in this documentation task.

Implementation and tests must use only fixture credentials/certificates and isolated tests. No real PostgreSQL, network, or infrastructure action is authorized.

Technical approach: allowlist and normalize enabled fields, validate public CA input and preserve atomic/legacy behavior. Documentation follows this issue and linked run. If a rollback is needed, Lead must assess a separately authorized revert and settings compatibility; no rollback has been executed.

## Earlier pending items — recorded before the later delivery update (2026-12-17)

The earlier delivery snapshot recorded the following pending lines. They remain dated evidence and are not silently erased by later coordinator-relayed evidence. No release approval or publication is implied.

- Earlier snapshot: Lead owned follow-up for reviews and any separately authorized merge; PR was open and unmerged.
- Earlier snapshot: Browser testing, full smoke, live database success, deployment, release and publication had not been performed; review and merge authorization were not established.
- Earlier snapshot: Production default branch, release candidate, full-smoke result, Tester and Platform Manager release sign-offs, production merge SHA, tag/target SHA, release URL and notes were not established; they remained separate future release gates.

See [[workflows/loops/issue-50-postgresql-settings-persistence-20261217|the linked run record]] and [[index/Workflows|Workflows]].

## Latest assignment update — 2026-12-17 18:20 +11:00

This update records information supplied with requestId `issue-50-delivery-20261217`, taskId `issue-50-persistence-defect-documentation`. The primary decision and specialist-return artifacts were not available for independent review in this documentation workspace; the facts below remain explicitly attributed to the assigning coordinator.

### Current relayed scope and defect evidence

- The assignment relays the CEO-approved Issue #50 scope: save, reload, replace, and clear every editable PostgreSQL setting, including username and public CA; never persist passwords or private keys; preserve `verify-full` and existing legacy and API/UI behavior. This differs from some narrower requirements retained in the earlier approval snapshot above. Preserve both records pending source-artifact reconciliation; do not characterize this as a formal amendment without the approved decision artifact.
- The original candidate `27ed5784435ca9a9b9b9aa7fa01dfc30b20f0fd8` failed the reported scope because it rejected username by default/certificate. Earlier tests did not validate the requested feature. This is the coordinator's delivery history, not a new local reproduction.
- Lead reports Developer Agent 1 implementation manifest revision `r1`, reviewed, changing `postgres-admin.mjs` and `postgres-admin.test.mjs`; commit/push `d9d238ff21f183c612c9c81a1ca25c4326632649`; PR [#52](https://github.com/ictnet-solutions/stoiq/pull/52) targets `develop`.
- Top-level source branch: `develop`. Actual feature branch: `issue-50-postgresql-connection-diagnostics`. Independent PR target: `develop`. Local workspace HEAD was read-only verified as `d9d238ff21f183c612c9c81a1ca25c4326632649`; remote PR head was not independently queried during this task.
- Labels and native GitHub issue-branch linkage were not independently verified. No GitHub issue or PR was created or changed by this documentation task.

### Independent test disposition relayed

- An earlier coordinator-relayed record claimed **TESTING PASSED** at exact SHA `d9d238ff21f183c612c9c81a1ca25c4326632649`, with 48 PostgreSQL/admin UI Node tests, 1 isolated API test, and 217 reporting-contract checks. That exact-SHA Test Specialist evidence is UNVERIFIED; those counts and the PASS are not verified independent acceptance and must not be relied on.
- Browser/Playwright tests were not run because the module was unavailable. No full smoke or live database test was run.
- CI was **in progress at the last supplied check**. Do not report CI success. Lead reports the PR remains open; no merge or deployment is reported. Any later candidate commit requires fresh exact-SHA acceptance.
- Lead disclosed an earlier test command accidentally ran in the host default checkout rather than this issue workspace; effects are unverified. The later 48 + 1 test evidence is reported from the correct issue workspace. This task did not inspect `postgres-admin-settings.json` or any values; no conclusion about the earlier command's access is made.

### Current gates and ownership

- Feature PR target `develop` is reported. Production release branch has not been resolved from GitHub `default_branch`; no release candidate SHA, full-smoke result, same-SHA Tester and Platform Manager release sign-offs, configured-branch merge SHA, new tag/target SHA, release URL, or release notes are evidenced.
- No merge, deployment, release, or publication is claimed. Next owner: Lead Developer for CI/PR disposition and remaining authorized delivery gates. Request Research Analyst source verification through the coordinator for the approval artifact and scope conflict; Platform Manager handles governance changes only if needed. No agent was launched by this task.
- Relevant MOC links already exist in [[index/Workflows|Workflows]]. The linked run record documents execution mode, evidence provenance, validation limits, and reporting blockers.
