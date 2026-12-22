---
title: "Issue #53 — Vault-backed admin startup and dependency readiness"
type: issue-specification
status: "OPEN; focused dependency-readiness table completion is recorded at 11d3e18c3699260021c232f2694e4f732476963a; full smoke and integration/publication gates remain open"
source_paths:
  - "https://github.com/ictnet-solutions/stoiq/issues/53 (issue body and metadata read 2026-12-17)"
  - "User/coordinator-supplied implementation status: requestId vault-integration-admin-redesign-20261217-1809; taskId vault-redesign-docs-status-r14-20261217"
  - "Live command-center events read 2026-12-17 via GET https://localhost:4173/api/events; selected event IDs and limitations recorded in [[workflows/loops/issue-53-vault-admin-readiness-20261217|run record]]"
  - "Fresh coordinator assignment: requestId issue53-live-readiness-ui-defect-20261219-1320; taskId issue53-documentation-review-109fc77-20261219-1633"
  - "Issue #53 workspace commit 109fc77e851e9f03849f563003cfb446816fad99, reviewed 2026-12-19"
  - "Coordinator result: requestId issue53-admin-panel-order-20261219-1650; taskId issue53-admin-panel-order-documentation; final SHA b525b472b54fa28c5a9ebe1c2fbab6490a457bc5"
  - "Coordinator-supplied bounded documentation assignment: requestId issue53-neo4j-vault-save-defect-20261221-0929; taskId issue53-neo4j-documentation; owner documentation-analyst"
  - "Live command-center events read 2026-12-21: developer result 4dc58d75-039b-40f1-b0ff-06e54e7d8923 and independent Tester result 5904c6a4-b260-4d44-a4c6-237ab639e7ae"
  - "Final coordinator-supplied documentation assignment: requestId issue53-neo4j-controls-disabled-20261221-1054; taskId issue53-neo4j-final-documentation; owner documentation-analyst"
  - "Issue #53 workspace final local/remote result: issue-53-vault-admin-readiness at 4ba99997f3457cfac93950c989b0910ab817fa37; origin/issue-53-vault-admin-readiness"
  - "Coordinator-supplied final readiness-table result: requestId issue53-readiness-table-20261221-1128; taskId issue53-documentation"
  - "Issue #53 workspace read-only Git verification, 2026-12-21: local and origin feature branch at 11d3e18c3699260021c232f2694e4f732476963a"
  - ".github/instructions/branch-release-policy.instructions.md"
  - ".github/skills/code-develop-loop/SKILL.md"
  - ".github/skills/code-develop-loop/references/issue-specification.md"
related:
  - "[[workflows/loops/issue-53-vault-admin-readiness-20261217|Issue #53 implementation and verification run — 2026-12-17]]"
  - "[[workflows/loops/issue-53-live-readiness-ui-review-20261219|Issue #53 live-readiness UI documentation review — 2026-12-19]]"
  - "[[workflows/loops/issue-53-admin-panel-order-20261219|Issue #53 administration panel order — 2026-12-19]]"
  - "[[workflows/loops/issue-53-readiness-table-20261221|Issue #53 dependency readiness table — 2026-12-21]]"
  - "[[workflows/Issue 53 workflow|Issue #53 workflow MOC]]"
  - "[[index/Workflows|Canonical Workflows MOC]]"
  - "[[workflows/issues/issue-7-vault-safe-bootstrap|Issue #7 Vault bootstrap history]]"
  - "[[workflows/issues/issue-19-tls-vault-network-service|Issue #19 Vault-backed service history]]"
created: 2026-12-17
updated: 2026-12-21
---

# Issue #53 — Vault-backed admin startup and dependency readiness

## Scope and source decision

GitHub issue [#53](https://github.com/ictnet-solutions/stoiq/issues/53), “Redesign Vault-backed admin startup and dependency readiness,” is **OPEN**. `gh issue view 53` returned no labels. This wiki page records the existing issue and its supplied implementation status; it does not create or edit a GitHub issue.

The issue body calls for a minimal admin/bootstrap UI that starts before PostgreSQL; server-side persistence of the verified Vault address and protected AppRole profile; successful admin login to unlock Vault; actual PostgreSQL credential writes to Vault followed by read-back verification; and overall readiness only when Vault and PostgreSQL are both ready. It also distinguishes optional/feature-level dependencies, forbids unsafe secret fallbacks, and excludes Outlook.

**Approved migration rule (requester decision recorded in the existing issue body):** migrate an existing bootstrap record only when its old bootstrap passphrase is explicitly supplied and validates. If it is unavailable or invalid, preserve the current encrypted record unchanged and request replacement Vault profile credentials. Never overwrite/delete the record or substitute the admin-console password for the old bootstrap passphrase.

The issue body remains the authoritative source for the full scope and approval boundary. Its #43/#50 cross-references describe related work, not a verified parent-issue relationship for #53.

## Acceptance criteria

- [ ] **AC-01 — Persisted Vault profile and login unlock:** Persist the verified Vault address and protected profile server-side; a successful admin login unlocks Vault without normal-startup manual unlock or repeat URL/credential entry. Provide an explicit retry/refresh and emergency lock.
- [ ] **AC-02 — PostgreSQL secret save and verification:** Write the actual submitted PostgreSQL credentials to Vault and read back/verify the actual values. Do not use synthetic write-probe markers as a substitute. Later startup retrieves the credentials from Vault.
- [ ] **AC-03 — Combined readiness:** Report overall readiness only after both Vault and PostgreSQL are ready. Fail closed for affected dependencies; dependency failure must not be reported as stale success. Neo4j remains separate/optional pending confirmation; Redis, RabbitMQ and Telegram are feature-level; Semantic Cache is optional; Outlook is excluded.
- [ ] **AC-04 — Non-destructive bootstrap migration:** With an explicitly supplied valid old bootstrap passphrase, migrate/re-encrypt the existing bootstrap safely. If absent or invalid, leave the prior encrypted record unchanged and request replacement Vault profile credentials. Exercise failure/interruption behavior with synthetic data.
- [ ] **AC-05 — Secret handling and recovery:** Do not expose passphrases or plaintext credentials in API responses, logs, browser storage or plaintext configuration. Preserve TLS verification. Document operator recovery and ensure refresh/retry does not require credential re-entry.
- [ ] **AC-06 — Verification:** Isolated synthetic auth/bootstrap, admin UI/API, Vault runtime, PostgreSQL, security and regression checks pass. No production credentials, live service use or production data migration is implied.

## Implementation and verification status — 2026-12-17

Coordinator-supplied status reports that the implementation is in progress and covers the approved migration rule, server-side persisted Vault address, login-triggered Vault unlock, PostgreSQL Vault write/readback and combined Vault+PostgreSQL readiness. This is an attributed implementation report, not a code review or acceptance verdict. The reported workspace and dirty state are recorded in the linked run page.

Test counts and review limitations are recorded with attribution in [[workflows/loops/issue-53-vault-admin-readiness-20261217#reported-checks-and-review|the run record]]. In short: Lead Developer reported targeted suites passing, with three bootstrap skips and repeated lock-test passes; the Test Specialist reported a later lock-fix retest passing. An earlier independent run found an intermittent lock race/`ENOENT`; exact BigInt file-identity checks were reported as the fix. The available live event for a subsequent r13 retest still records acceptance blocked on an immutable candidate and skipped checks, so the later pass report is preserved as supplied but does not establish exact-SHA acceptance. A Senior Developer reported no code findings on the lock fix but could not run tests because of workspace Argon2 resolution. A combined API retest is pending.

Playwright is blocked by missing Chromium; full smoke has not run. Runtime/PostgreSQL/UI owner reconciliation is blocked because prior owners cannot be contacted/verified. No immutable candidate SHA exists: changes are uncommitted. Therefore implementation acceptance remains **BLOCKED / pending**, not complete.

## Fresh bounded readiness-UI review — 2026-12-19

This dated section is additional evidence for the separate request `issue53-live-readiness-ui-defect-20261219-1320`; it does not erase or convert the older 2026-12-17 history above into a claim that the full issue was accepted.

Documentation Analyst reviewed clean feature-branch HEAD `109fc77e851e9f03849f563003cfb446816fad99` in the assigned Issue #53 workspace. The commit changes only `administration.html` and `tests/issue7-test-profile-ui.test.mjs`. The readiness UI now derives displayed overall readiness from Vault and PostgreSQL, so optional Neo4j `false`/`optional-not-checked` does not invalidate overall readiness when both required dependencies are true. Both retry actions call the readiness endpoint after an accepted refresh request, including PostgreSQL.

The targeted Playwright file also verifies one occurrence of the consolidated Vault UI selectors, no Outlook UI, no private-test-profile UI or API calls, readiness refresh after both retries, and absence of synthetic credentials from rendered body text. At the exact commit, local `node --test tests/issue7-test-profile-ui.test.mjs` produced **2 pass, 0 fail, 0 skipped**.

This is bounded local evidence, not independent Tester sign-off or full secret-leakage coverage. The candidate was not shown as pushed to its remote-tracking ref during this review. PR, CI, full smoke, full Issue #53 acceptance, merge and publication evidence remain unverified. See [[workflows/loops/issue-53-live-readiness-ui-review-20261219|the fresh run record]].

## Administration panel ordering completion — 2026-12-19

The later material development result is recorded at clean local/origin SHA `b525b472b54fa28c5a9ebe1c2fbab6490a457bc5`. It orders the production administration panels as Vault, PostgreSQL, Neo4j, Redis, RabbitMQ, Telegram, Semantic Cache and Outlook. PostgreSQL retains its credential-Vault subsection; Ollama is nested in Semantic Cache; Outlook is the distinct last panel. The result has one Vault panel and no private-test-profile UI.

The supplied focused retest was **6 passed, 0 failed**, and live served-page Playwright verified the exact order, single Vault, nested Ollama and private-profile count `0`. The restoration of Outlook conflicts with the earlier issue-body statement that Outlook is excluded; no approved amendment was supplied, so both dated sources are preserved without treating either as silently superseded. This bounded exact-SHA development completion is not independent Tester acceptance. PR, CI, full smoke, integration and publication gates remain open. See [[workflows/loops/issue-53-admin-panel-order-20261219|the panel-order run record]].

## Neo4j Vault-save defect completion — 2026-12-21

Documentation task `issue53-neo4j-documentation`, assigned by Development Manager under `requestId=issue53-neo4j-vault-save-defect-20261221-0929`, records the earlier bounded defect result supplied through the coordinator and reconciled to live command-center developer and Tester events. This entry changes wiki documentation only.

- Cause: `administration.html` always sent `username` in Vault mode, and saved-configuration preservation was incomplete.
- Feature branch: `issue-53-vault-admin-readiness`.
- Tested candidate SHA: `09f825501ccd0cf1aacda67f31964afd31d264ac`.
- Candidate changed paths: `administration.html`, `neo4j-admin.mjs`, `neo4j-admin.test.mjs`, `neo4j-admin-ui.test.mjs`, `agent-command-server.test.mjs`.
- Independent exact-SHA verdict: **TESTING PASSED**, focused **28 PASS / 0 FAIL / 0 BLOCKED** (Neo4j unit/API plus one Playwright UI run).
- Acceptance evidence: Vault requests omit username and password; an explicit Vault-save manual request sends both; mismatched input is rejected; prior `credentialRef`, Vault selection, TLS and CA configuration are preserved.
- Candidate boundary: `neo4j-admin-settings.json` is user-owned, remained untouched and unstaged, and was outside the candidate.
- Untested gates: no full smoke or live services were run. No PR, merge, release or deployment was performed or claimed.

The live event window contained the Developer result (`4dc58d75-039b-40f1-b0ff-06e54e7d8923`) and Tester result (`5904c6a4-b260-4d44-a4c6-237ab639e7ae`) for sibling tasks under the same requestId, but no separate command-center event for `issue53-neo4j-documentation` at reconciliation time. The documentation acknowledgment and result are therefore returned directly to Development Manager for attributed relay. Existing [[workflows/Issue 53 workflow|Issue #53 workflow MOC]] and [[index/Workflows|canonical Workflows MOC]] already link this issue record, so no additional MOC page or duplicate run/defect record is needed.

### Final focused live defect outcome — 2026-12-21

The final coordinator assignment was `issue53-neo4j-controls-disabled-20261221-1054` / `issue53-neo4j-final-documentation`, owned by Documentation Analyst. The result is recorded here once as the dated continuation of the same defect.

- Workspace: `C:\Users\user\Documents\development\stoiq-development\code-development-branches\issue-53-vault-admin-readiness`.
- Branch: `issue-53-vault-admin-readiness`; source/independent PR target: `develop`; local and `origin/issue-53-vault-admin-readiness` final SHA: `4ba99997f3457cfac93950c989b0910ab817fa37`.
- Root cause: a synchronous exception during busy-state/DOM setup occurred before the submit `try/finally`, leaving `neo4jBusy` and Save controls stuck disabled.
- Final changed application paths: `administration.html` and `neo4j-admin-ui.test.mjs`. Focused behavior now recovers from a failed save and enables a successful retry; Vault-saved credential fields remain disabled while Save remains enabled; the CA action/click path is handled.
- Validation supplied for the final SHA: `npm run test:neo4j-admin` **31/31**, focused direct `neo4j-admin-ui.test.mjs` **1/1**, total **32 passed / 0 failed**. No Playwright page errors were reported.
- Server recovery checks: **4/4 passed**. Candidate PID `62860` ran `node agent-command-server.mjs` from the issue workspace at `127.0.0.1:4187`; `/health` returned HTTP 200 with service `agent-command-center`, agents `15`, events `0`.
- Settings SHA-256 `4FC323B4...` was reported unchanged and auth state preserved. The only pre-existing modified file reported was `neo4j-admin-settings.json`; it was outside the candidate. No live credentials or services were used.
- Push completed at the exact final SHA. No PR, merge, release or deployment was performed or claimed. No residual risk was reported.

No matching command-center lifecycle event for this final requestId/taskId was found in the retained `agent-events.json`; the supplied coordinator assignment/result is therefore the documented source for this final update. This exact-SHA focused result is development/test evidence, not full Issue #53, PR, release, or publication acceptance. The existing MOC links remain sufficient; no duplicate page or link was added.

## Dependency readiness table completion — 2026-12-21

The focused coordinator assignment `issue53-readiness-table-20261221-1128` / `issue53-documentation` records the current readiness-table result without superseding earlier dated evidence.

- Final local and remote feature SHA: `11d3e18c3699260021c232f2694e4f732476963a`, verified read-only for both the dedicated issue workspace and `origin/issue-53-vault-admin-readiness`.
- The UI now exposes an accessible six-row semantic dependency table instead of a one-line summary.
- Mandatory overall readiness remains Vault+PostgreSQL. Neo4j, Redis, RabbitMQ and Telegram remain optional and cannot change the overall gate.
- RabbitMQ remains `Not checked` without safe established passive/read-only evidence. Redis and Telegram use safe current read-only evidence where available. Unknown/invalid values are sanitized; green requires current evidence.
- Changed paths: `administration.html`, `agent-command-server.mjs`, `dependency-readiness.mjs`, `dependency-readiness.test.mjs`, `tests/administration-readiness.playwright.mjs`, `tests/issue7-test-profile-ui.test.mjs`, `tests/vault-runtime-api.test.mjs`.
- User-owned `neo4j-admin-settings.json` and `postgres-admin-settings.json` remained modified, unchanged and unstaged. No values were recorded.
- An earlier candidate identified by prefix `bcd227...` had one focused `postgresCredentialsForm` failure. A targeted fix was included in the final SHA.
- Final independent focused technical evidence: **10 passed, 0 defects/failed**. Dependency unit **5/5**, Playwright state/optional/invalid/secret-free checks, semantics/style probe, Issue #7 UI **3/3**, and overall-readiness criterion all passed.
- Test Specialist lifecycle reporting ended `BLOCKED` only because event TLS reporting failed with `PartialChain`; the focused API/Playwright checks themselves passed.
- Final local recovery evidence: PID `63788`, listener `127.0.0.1:4173`, HTTPS 200 `{"ok":true,"service":"agent-command-center"}`, using the existing `start.cmd`/bridge method; auth/state preserved.
- No full smoke, PR, merge, release or deployment was performed.

The retained event file had no matching entry for this documentation requestId/taskId. The coordinator assignment and result are the source for that identity. Live lifecycle reporting remains unavailable due `PartialChain`. RabbitMQ remains `Not checked` until safe passive tracker/query evidence exists. Full trace is in [[workflows/loops/issue-53-readiness-table-20261221|the focused run record]].

## Branch, PR and approval boundary

- Repository: `ictnet-solutions/stoiq`; issue #53 is OPEN and has no labels (GitHub metadata read 2026-12-17).
- Source branch: `develop`; branch point/source SHA `6fd2fa11e2a107feeb90f5b6662088c5e994f4d3`, verified as merged PR #52’s `develop` merge commit.
- Feature branch: `issue-53-vault-admin-readiness`; branch/workspace and HEAD verified read-only at `6fd2fa11e2a107feeb90f5b6662088c5e994f4d3`.
- Workspace: `C:\Users\user\Documents\development\stoiq-development\code-development-branches\issue-53-vault-admin-readiness`. `git status --short --branch` showed fourteen modified tracked files and one untracked test file; all are uncommitted. A commit SHA identifies only the checked-in base, not this dirty candidate.
- Independent PR target: `develop` under the top-level issue branch policy. **No Issue #53 PR exists or is claimed.** No native GitHub Development-link verification was supplied.
- Publication boundary: no commit, PR, merge, release, deployment or production operation is reported. No Tester acceptance or Platform Manager publication/release sign-off is claimed.
- Release promotion is not in scope and has not been started: GitHub `default_branch` was not resolved, no release candidate SHA exists, full smoke is not run, and there are no same-SHA Tester/Platform Manager sign-offs, release PR, configured-production-branch merge SHA, new tag/target SHA, release URL or release notes.

## Test, documentation and rollback plan

Continue isolated synthetic tests for bootstrap migration/rotation and failure handling, admin/API/parser integration, Vault runtime, PostgreSQL service/UI and combined readiness. Re-run the independent combined API checks on an immutable candidate SHA; retry Playwright only once Chromium is available. Run full smoke only when authorized and record its full scope/result. New commits invalidate earlier test evidence.

Update the operator/recovery documentation with the preserved-record/replacement-profile rule and login/unlock/readiness flow before acceptance. No production data migration or real-secret testing is included.

For rollback, preserve the existing encrypted bootstrap record unless a valid old passphrase has been supplied and the migration can be verified. No production change or rollback was performed. Any implementation-level atomic rollback mechanism remains to be verified with synthetic interruption/failure tests; do not infer one from this specification.

## Links

- [[workflows/loops/issue-53-vault-admin-readiness-20261217|Issue #53 implementation and verification run]]
- [[workflows/loops/issue-53-live-readiness-ui-review-20261219|Issue #53 live-readiness UI documentation review — 2026-12-19]]
- [[workflows/loops/issue-53-admin-panel-order-20261219|Issue #53 administration panel order — 2026-12-19]]
- [[workflows/loops/issue-53-readiness-table-20261221|Issue #53 dependency readiness table — 2026-12-21]]
- [[workflows/Issue 53 workflow|Issue #53 workflow MOC]]
- [[index/Workflows|Canonical Workflows MOC]]
