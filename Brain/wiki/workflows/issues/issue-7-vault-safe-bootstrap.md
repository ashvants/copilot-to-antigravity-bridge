---
title: "Issue #7 — Vault safe bootstrap and bounded secret management"
type: issue-specification
status: "Merged to develop via PR #20 (cebb4c71a40a506692ce4de9de92b370a07cdac2); live read-only Vault Test Connection PASS 2026-11-30; stale integration fixture fixed on fix/7-live-vault-validation; probe zero-retention and production KV policy carried to #19"
source_paths:
  - "2026-11-30 Platform Manager assignment: requestId issue7-complete-20261130; taskId issue7-wiki-1532fca; supplied Lead Developer approval, developer-reported test results, TLS handshake findings and destinationIp decision; raw reports, logs and event receipts unavailable"
  - "https://github.com/ictnet-solutions/stoiq/commit/1532fcaa348734567ed1726bb362d0933cce8a0a"
  - "vault-test-profile.mjs"
  - "vault-test-profile-input.mjs"
  - "vault-operator-input.mjs"
  - "tests/issue7-test-profile-api.test.mjs"
  - "tests/issue7-test-profile-service.test.mjs"
  - "tests/issue7-test-profile-ui.test.mjs"
  - "tests/issue7-token-cleanup.test.mjs"
  - "tests/vault-bootstrap.playwright.mjs"
  - "2026-11-30 assignment: requestId 9cd93bf5-0ebc-4c3b-9c95-351aca7b1271; taskId docs-private-test-connection-scope; supplied Platform Manager decision and research/design task references; raw reports and event receipts unavailable"
  - "vault-bootstrap.mjs"
  - "agent-command-server.mjs"
  - "administration.html"
  - "tests/vault-bootstrap.test.mjs"
  - "Development Manager assignment: requestId 9cd93bf5-0ebc-4c3b-9c95-351aca7b1271; taskId docs-consolidated-fix-issue7-20261129; supplied Lead Developer task lead-review-final-snapshot-qualification-9aa; raw review artifact and receipt unavailable"
  - "Development Manager assignment: requestId 9cd93bf5-0ebc-4c3b-9c95-351aca7b1271; taskId docs-fix-test-history-snapshots-9aa; supplied Lead Developer task lead-review-test-failure-9aa; review artifact and receipt unavailable"
  - "Development Manager assignment: requestId 9cd93bf5-0ebc-4c3b-9c95-351aca7b1271; taskId docs-record-test-failure-9aa; supplied Test Specialist task test-exact-c061334a"
  - "C:/Users/user/AppData/Local/Temp/1795935689999-copilot-tool-output-17792-f9fe2a21-e7af-476b-834b-54619e8d079a.txt"
  - "Development Manager assignment: requestId 9cd93bf5-0ebc-4c3b-9c95-351aca7b1271; taskId docs-record-review-accepted-20261129; supplied Lead Developer review task lead-review-issue7-ack-record-20261129; raw review artifact, event receipt and review fingerprint/hash unavailable"
  - "Development Manager assignment: requestId 9cd93bf5-0ebc-4c3b-9c95-351aca7b1271; taskId docs-fix-unverified-ack-20261129; supplied then-latest Lead Developer review task lead-review-issue7-doc-label-fixes-20261129; raw review artifact and event receipt unavailable"
  - "Development Manager assignment: requestId 9cd93bf5-0ebc-4c3b-9c95-351aca7b1271; taskId docs-fix-issue7-historical-labels-20261129; supplied Lead Developer review task lead-review-issue7-docs-round2; raw review artifact and receipt unavailable"
  - "Documentation Analyst assignment: requestId 0f7b564a-5e76-46ae-a3ad-e7bfdf401907; taskId docs-fix-ea157-test-record"
  - "Coordinator-supplied Test Specialist report: taskId test-final-ea1573; exact tested SHA ea1573461f90073076567d1af9be84af660e8195; raw artifact path and receipt unavailable in this worktree"
  - "Development Manager assignment: requestId 0f7b564a-5e76-46ae-a3ad-e7bfdf401907; taskId docs-record-final-b60-tests; supplied Test Specialist results test-final-b60f72 and test-dependency-restored-b60f72; raw logs unavailable"
  - "Lead Developer review supplied for task issue7-review-docs-1e13; review artifact unavailable locally"
  - "Development Manager-supplied Test Specialist recheck reference: taskId issue7-live-doc-recheck-1e13; raw report, commands, and logs unavailable locally"
  - "Development Manager-supplied Test Specialist report reference: taskId test-pushed-sha-1e13; raw report artifact/path unavailable locally"
  - "Coordinator-supplied Test Specialist results on ce5817933a9c7e352aa702d23f87422cb0e9e4c7: test-docs-ce5817, test-full-suite-ce5817, test-node-22-15-ce5817; raw report/log path unavailable"
  - "Earlier Lead Developer review supplied by Development Manager: taskId lead-review-docs-ce581; corrections required and prior diff not accepted; review artifact unavailable locally"
  - "Development Manager-supplied later report: Lead Developer cleared the prior link-corrected three-page wiki snapshot; primary artifact/event, review fingerprint/hash and taskId not supplied"
  - "Actual Lead Developer tool result: requestId 0f7b564a-5e76-46ae-a3ad-e7bfdf401907; taskId lead-review-docs-reconcile-snapshots; verdict ACCEPT for the whole then-present reconciliation three-file diff, no findings; no raw API event/receipt, fingerprint/hash or separate artifact supplied"
  - "Documentation correction assignment: requestId 0f7b564a-5e76-46ae-a3ad-e7bfdf401907; taskId docs-correct-test-ce581"
  - "Historical documentation assignment: requestId 0f7b564a-5e76-46ae-a3ad-e7bfdf401907; taskId docs-record-test-ce581"
  - "Documentation Analyst snapshot-language follow-up: requestId 0f7b564a-5e76-46ae-a3ad-e7bfdf401907; taskId docs-finalize-snapshot-language"
  - "https://github.com/ictnet-solutions/stoiq/commit/1e13dacfc1e1583e7e36cca871c6875ef4f8810f"
  - "Platform Manager/coordinator-supplied verified final delivery evidence for requestId issue7-final-delivery-20260601, taskId docs-final-evidence-442f93"
  - "https://github.com/ictnet-solutions/stoiq/issues/7"
  - "https://github.com/ictnet-solutions/stoiq/issues/8"
  - "https://github.com/ictnet-solutions/stoiq/issues/19"
  - "https://developer.hashicorp.com/vault/api-docs/auth/approle"
  - "https://developer.hashicorp.com/vault/api-docs/secret/kv/kv-v2"
  - ".github/instructions/branch-release-policy.instructions.md"
  - ".github/skills/code-develop-loop/SKILL.md"
  - ".github/skills/code-develop-loop/references/issue-specification.md"
  - ".github/skills/code-develop-loop/references/run-record.md"
  - "vault-runtime.mjs"
  - "docs/vault-runtime.md"
  - "docs/vault-bootstrap.md"
  - ".github/workflows/vault-bootstrap-ci.yml"
  - "tests/vault-runtime.test.mjs"
  - "tests/vault-runtime-api.test.mjs"
  - "tests/issue7-secretid-safety.test.mjs"
  - "tests/issue7-probe-safety.test.mjs"
  - "tests/issue7-readiness-safety.test.mjs"
related:
  - "[[workflows/loops/issue-7-dm-delivery-pretest-20261128#Test connection implementation 1532fcaa 2026-11-30|Test connection implementation 1532fcaa]]"
  - "[[workflows/loops/issue-7-dm-delivery-pretest-20261128#Test Specialist failure at 9aa 2026-11-29|Test Specialist failure at 9aa]]"
  - "[[workflows/loops/issue-7-dm-delivery-pretest-20261128#Lead review accepted for c061 2026-11-29|Lead review accepted for c061]]"
  - "[[workflows/loops/issue-7-dm-delivery-pretest-20261128#Unverified acknowledgment correction 2026-11-29|Unverified acknowledgment correction]]"
  - "[[workflows/loops/issue-7-dm-delivery-pretest-20261128#Historical assignment label correction 2026-11-29|Historical assignment label correction]]"
  - "[[workflows/loops/issue-7-dm-delivery-pretest-20261128#Historical Test Specialist report ea157346|Historical Test Specialist report — ea157346]]"
  - "[[workflows/loops/issue-7-dm-delivery-pretest-20261128#Final Test Specialist return — 2026-11-29|Final Test Specialist return — exact SHA b60f72e6]]"
  - "[[workflows/loops/issue-7-dm-delivery-pretest-20261128#Snapshot-language follow-up — 2026-11-29|Snapshot-language follow-up — 2026-11-29]]"
  - "[[workflows/loops/issue-7-dm-delivery-pretest-20261128#issue7-doc-review-fixes|Documentation review fixes and live-doc recheck]]"
  - "[[workflows/loops/issue-7-dm-delivery-pretest-20261128#test-specialist-pushed-sha-1e13-report|Test Specialist report summary — pushed SHA 1e13dac]]"
  - "[[workflows/loops/issue-7-dm-delivery-pretest-20261128#Historical Test Specialist reruns ce581 2026-11-29|Historical Test Specialist reruns — ce581]]"
  - "[[workflows/loops/issue-7-dm-delivery-pretest-20261128]]"
  - "[[Workflows]]"
created: 2026-11-28
updated: 2026-11-30
---

# Issue #7 — Vault safe bootstrap and bounded secret management

## Live Vault validation and merged-SHA check — 2026-11-30

- Merged: PR #20 → `develop`, merge commit `cebb4c71a40a506692ce4de9de92b370a07cdac2` (2026-11-30T02:18:49Z). No GitHub checks were reported on PR #20.
- Live target: `https://vault.ictnetsolutions.com.au:443`, Windows system trust roots with hostname verification. Local admin served over trusted HTTPS on `https://localhost:4173` from a minimized environment with no `VAULT_*` variables inherited; running code tree identical to `cebb4c71`.
- Initial Test Connection failure: test AppRole token policies `default`, `stoiq-probe-policy`; `sys/capabilities-self` on `secret/data/stoiq/health-probe/readiness-absent` returned `deny`; read returned 403. Policy granted only `stoiq-probe/*`. Operator added a read-only rule for that single readiness path. No application change.
- Result: Administration **Private Vault test connection** returned "Test connection succeeded (login, health and KV readiness read; token revoked). No KV writes were made." Diagnostic token revoke-self returned 204. No credentials, tokens or secret values recorded.
- Merged-SHA tests: clean worktree of `cebb4c71`, `npm ci`, Node `22.23.2`, `VAULT_*` removed: `node --test tests/vault*.test.mjs tests/issue7*.test.mjs` (15 files). First run found one stale fixture in `tests/vault-bootstrap-integration.test.mjs` (protector fingerprint pinned before `1532fcaa`; requests missing the later-required `unlimitedSecretIdConfirmed`). `1532fcaa` changes to `vault-bootstrap.mjs` reviewed: no storage-location or protector change. After fixture fix: 241 tests, 239 pass, 0 fail, 2 skipped. This file is not part of `npm test`.
- Carried to #19 (not #7 blockers): production AppRole policy has no grant under `secret/stoiq`, so live KV consumer writes and the explicit write probe are not live-validated; probe tombstone/zero-retention reconciliation; TLS/network setup. Tracked in [[workflows/issues/issue-19-tls-vault-network-service|Issue #19 specification]].

## Test connection implementation 1532fcaa — 2026-11-30

Source: Platform Manager assignment requestId `issue7-complete-20261130`, taskId `issue7-wiki-1532fca`. Facts below are as supplied; raw review, test logs and event receipts were not supplied. Commit existence and changed paths verified locally with `git show --stat`; behavior not reviewed by Documentation Analyst.

- **Branch/SHA:** source `develop` → feature `feature/7-vault-approle-kv2` → independent PR target `develop`. Implementation commit `1532fcaa348734567ed1726bb362d0933cce8a0a` (pushed, per assignment), sole commit after `f34f3000…`.
- **Implementation (commit 1532fcaa):**
  - Separate encrypted test profile in `vault-test-profile.mjs`, reusing `createVaultBootstrap`; non-secret origin stored separately.
  - `POST /api/admin/vault/test-profile`: validate-before-persist, serialized.
  - `POST /api/admin/vault/test-profile/check`: login, health, KV readiness read only, then lock + revoke. No KV write/probe.
  - `administration.html` panel with reusable/unlimited SecretID warning.
  - Runtime regressions fixed: generic `Vault runtime unavailable` contract kept; failed unlock revokes the obtained token.
- **Platform Manager decision 2026-11-30:** `destinationIp` pinning **dropped**. Use HTTPS origin with standard Node TLS verification (system roots, hostname/IP SAN). Supersedes any reading of criterion 4 below that requires IP pinning; TLS trust and hostname verification remain required.
- **Review:** Lead Developer **APPROVED** (artifact not supplied).
- **Developer-reported tests at 1532fcaa, Node 24.21.0 (not independent acceptance):** focused vault/issue7 — 240 tests, 238 pass, 0 fail, 2 skip (Windows-inapplicable symlink/POSIX permissions); `npm run test:server` 32/32; `tests/vault-bootstrap.playwright.mjs` PASS.
- Independent Test Specialist acceptance: PASS at e828dce407cdc0e5c1232eb9e5575475c5c35e68 (D1 test copy-list fix) — Node 22.15.0, 22.23.2, 24.21.0 focused 238/0/2, server 32/32, vault-bootstrap Playwright PASS; full npm test exit 0 on 24.21.0. Live Vault validation BLOCKED (external HTTPS hostname/certificate).
- **Live Vault validation: BLOCKED (external).** 2026-11-30 unauthenticated TLS handshake checks: `10.10.0.20:8200` serves plain HTTP (`ERR_SSL_WRONG_VERSION_NUMBER`); `10.10.0.20:443` rejects without hostname SNI (`ERR_SSL_TLSV1_ALERT_INTERNAL_ERROR`); configured `VAULT_ADDR` host `10.10.0.129` times out. Approved design requires HTTPS with a verified certificate; operator must provide the Vault HTTPS hostname (DNS-resolvable) with a certificate trusted by system roots.
- **Residual risks:**
  1. If revoke after failed unlock itself fails, the token survives until TTL (caller sees generic error).
  2. Windows reparse-point check likely inert; symlink check applies.
  3. Duplicated default-directory logic.
  4. Each save/check may spend a SecretID use; UI warns.
- **Remaining open:** probe zero-retention (KV v2 metadata/tombstone) — unchanged; separate probe still **NOT APPROVED** (see below).
- **Untested publication gates:** feature PR/merge, release candidate SHA, full smoke, Tester and Platform Manager sign-offs, merge SHA, tag, release URL and notes — none evidenced.

Run trace: [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Test connection implementation 1532fcaa 2026-11-30|run record]].

## Private test connection scope — 2026-11-30

> **Superseded in part 2026-11-30 by [[#Test connection implementation 1532fcaa — 2026-11-30]]:** “not implemented” and the f34 HEAD/intake statements below are historical to the f34 snapshot; the slice is now implemented at `1532fcaa`. Criterion 4's “approved safe target” no longer includes `destinationIp` pinning. Criteria remain unaccepted pending independent Test Specialist verdict.

The assignment supplies Platform Manager's final operational research decision: **APPROVED**, 2026-11-30, exclusively for a separately authenticated and encrypted private test connection UI slice, following Research Analyst `research-private-test-connection` and Lead Developer `lead-resolve-test-profile-design`. User expressly approved separate test AppRole fields saved encrypted and a test connection. Raw research, design, decision artifacts and event receipts were not supplied; exact research revision is unknown. This is not approval of implementation, the complete issue, a probe, publication or deployment.

The separately proposed zero-retention probe is **NOT APPROVED**: KV v2 metadata deletion lacks CAS; external isolation and delayed-request fencing are unproven. Overall #7 remains **BLOCKED**. An earlier staged-guard diagnostic is unverified, not a pass; a tool rejected independent synthetic race reproduction, and this task did not retry it. Operator reports a test-only AppRole/private mount and one test; neither live policy nor TLS was independently verified.

### Acceptance criteria for the approved slice — not yet accepted

1. Provide distinct test AppRole fields in the administration UI, save them only in a separately authenticated encrypted test-profile store, and isolate legacy data. Production v1/v2 records remain unchanged; no plaintext credential or environment fallback. Explicit local HTTPS admin action and unlock are required.
2. Before any candidate authentication, finish all input byte, target and operator checks and authorize against the current test-profile passphrase. Invalid input, unsafe target, missing assertion or wrong passphrase produces no authentication and no protected persistence. Exact byte limits and the detailed operator-check contract require research/design source verification.
3. Serialize concurrent replacements across authentication **and** persistence. Authenticate the actual candidate, then confirm revocation of its known token before protected persistence; failure or uncertainty fails closed. Never silently assert the previous credential survived an uncertain post-replacement crash.
4. Require system TLS trust and hostname verification. Restrict endpoints to the approved safe target; prevent redirects or proxies from causing unintended credential egress. Denied target, trust/hostname failure, redirect or unsafe proxy fails closed.
5. Connection check performs no KV write or probe. Redact credentials, passphrases and tokens from UI responses, errors and logs. Warn that validation authentication can consume a finite-use SecretID; an operator assertion is not a technical guarantee of unlimited uses. Uncertain outcomes fail closed.
6. With synthetic fixtures only, independently exercise authorization ordering, byte/target/operator rejection, concurrent replacement, actual-candidate validation and known-token revocation failures, persistence/crash uncertainty, legacy/production isolation, TLS negatives, redirect/proxy egress, no-KV-write and redaction. Include local HTTPS UI action/unlock and the finite-use warning. No criterion is passed by this documentation update.

Expected research target paths: `vault-bootstrap.mjs`, `vault-runtime.mjs`, `agent-command-server.mjs`, `administration.html` and existing tests including `tests/vault-bootstrap.test.mjs` and `tests/vault-runtime.test.mjs`; existence checked, behavior not reviewed here. Implementation owner must confirm exact interfaces, byte limits, fixtures and test commands from the missing source reports. No dependencies or label changes approved; historical issue label `enhancement` is unrefreshed. Document the isolated operator flow and failures as part of implementation. On defect, stop and route a scoped fix/retest to Lead Developer; do not revert, touch live Vault or claim recovery from uncertain replacement.

Local intake: top-level source `develop`, recorded merge-base with local `origin/develop` `ebf42b4e977adf05394ac0a3d34c2f3b29a6efbb`; existing feature branch `feature/7-vault-approle-kv2`; independent PR target `develop`; HEAD `f34f3000d87d40a25079a79e0149fdf571dd9647`. No fetch or current native-link/remote verification. The supplied f34 Test Specialist verdict was **BLOCKED**, and the earlier docs defect was corrected on f34; raw report and correction evidence are unavailable here. Neither this verdict nor older results apply to a future SHA. These uncommitted wiki edits are not part of f34. See [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Private test connection scope 2026-11-30|run record]] and [[Workflows|workflow MOC]]; older “latest/current” language below describes its dated snapshot.

## Test Specialist failure at 9aa — 2026-11-29

Development Manager supplied Test Specialist task `test-exact-c061334a`: **TESTING FAILED** on exact pushed SHA `9aa42c01cc15a457363925644625625660671d69`, branch `feature/7-vault-approle-kv2`. Finding **DOC-ISSUE7-STATUS-01 (High)**: this specification's frontmatter incorrectly described the subsequent documentation as dirty/unreviewed and its pushed SHA as pending, although the reviewed status-correction snapshot had become the pushed candidate. The reviewer details for that status-correction snapshot were not supplied. The finding and verdict apply to 9aa, not any later candidate. Tester reported no source changes.

The raw targeted-test output was locally readable; it confirms the Node version, command, summary and skips, but does not independently establish the full verdict, checkout SHA, environment, review, CI or unrun matrix. See [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Test Specialist failure at 9aa 2026-11-29|the attributed run record]] and [[Workflows]]. This documentation correction needs independent review and an exact-SHA Test Specialist retest of the next candidate. It does not establish #7 readiness for #19.

The [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Consolidated snapshot correction 9aa 2026-11-29|consolidated correction]] records the supplied **CORRECTIONS REQUIRED** Lead review and qualifies earlier review, dirty-tree and testing claims to their historical snapshots. The 9aa failure remains the latest supplied test verdict; no later candidate verdict is asserted.

## Lead review accepted for c061 — 2026-11-29

Development Manager supplied Lead Developer task `lead-review-issue7-ack-record-20261129`: **ACCEPT**, no findings, limited to the documentation snapshot subsequently committed as `c061334a95cb34afc639af0e7259b8782254f6ce`. No raw review artifact, event receipt or review fingerprint/hash was supplied. The parent reports local and remote were verified equal at that historical check; this owner did not independently verify the remote. No product tests on c061 were supplied or run in that task. At that handoff c061 was **BLOCKED**, awaiting exact-SHA Test Specialist acceptance and remaining workflow gates.

At that historical handoff, the later documentation snapshot was unreviewed and its eventual pushed SHA unknown; the Tester was paused pending that SHA. The coordinator now identifies the reviewed status-correction snapshot as pushed candidate 9aa. The c061 review and historical ea157 result do not accept 9aa or a later candidate. See [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Lead review accepted for c061 2026-11-29|the historical run record]].

## Historical documentation review — 2026-11-29

Historical review at the correction handoff: Development Manager supplied Lead Developer task `lead-review-issue7-doc-label-fixes-20261129`: **CORRECTIONS REQUIRED** for the prior run-record assertion of same-ID ownership acceptance. The supported Documentation Analyst invocation returned work, but its response omitted explicit acceptance; no acknowledgment or command-center receipt is inferred. The raw review artifact, event receipt and reviewed fingerprint were not supplied. Documentation Analyst locally corrected the run-record wording and review metadata under task `docs-fix-unverified-ack-20261129`; at that handoff, remediation awaited independent review. The later manager-supplied c061 review outcome and 9aa test result are recorded above. See [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Unverified acknowledgment correction 2026-11-29|the correction run record]].

## Historical Test Specialist report — ea157346 — 2026-11-29

The Development Manager supplied the historical Test Specialist result for task `test-final-ea1573`, exact tested SHA `ea1573461f90073076567d1af9be84af660e8195`. It is not a test of c061, 9aa or a later candidate; its exact-SHA result and evidence boundary are recorded in the [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Historical Test Specialist report ea157346|run record]]. It is coordinator-attributed; no raw report artifact path or receipt is available in this worktree. This Documentation Analyst did not rerun tests.

| Supplied check | Result | Evidence boundary |
|---|---|---|
| Windows Node `22.23.2` targeted suite | 209 passed / 0 failed / 2 skipped | Test Specialist task `test-final-ea1573`; exact tested SHA above. |
| Windows Node `22.15` targeted suite | 209 passed / 0 failed / 2 skipped | Test Specialist task `test-final-ea1573`; exact tested SHA above. |
| Vault Playwright | PASS on both Node versions | Test Specialist report attribution. |
| `npm test` | 75 Node/browser tests passed | Test Specialist report attribution. |
| Full smoke | Isolated technical scope only | Does not establish ordered role execution or full workflow acceptance. |
| CI and workflow gates | No CI; ordered handoffs, live-server acceptance and reporting blocked | Overall Test Specialist verdict for ea157 was **BLOCKED**. |

Finding `DOC-EA1573-01`: stale-SHA documentation finding on the tested ea157 SHA. That historical report's verdict was **BLOCKED** because of this documentation finding and incomplete workflow gates; it is not a c061 test result. These test results do not indicate product-code failure, establish criterion-level acceptance, or mark any AC accepted. This wiki update records the supplied finding/results; it is not evidence that the tested SHA's documentation finding was fixed. A later documentation change has a different SHA and requires exact-SHA retesting.

## Historical Test Specialist return — 2026-11-29

The Development Manager supplied the Test Specialist task returns `test-final-b60f72` and `test-dependency-restored-b60f72`. These report product-code testing **PASS** on exact commit `b60f72e6a471dc975d96f7e08cd93a46616938ea`, branch `feature/7-vault-approle-kv2`. The reports are attributed task returns, not raw logs or event receipts. This owner did not rerun product tests.

Traceability: top-level source branch `develop`; recorded source SHA `ebf42b4e977adf05394ac0a3d34c2f3b29a6efbb`; actual feature branch `feature/7-vault-approle-kv2`; independent feature PR target `develop`. The tested SHA is the supplied exact b60 commit. No new commit, push or remote-head verification is claimed here.

| Check | Supplied result | Evidence boundary |
|---|---|---|
| Initial targeted Issue #7 safety/runtime/API/bootstrap/integration/fixture-TLS run (`test-final-b60f72`) | **Initial attempt failed** because isolated dependencies lacked `@node-rs/argon2`. | Supplied task return; raw logs unavailable. |
| Dependency restoration | `npm ci` restored lockfile dependencies in the isolated checkout; no package manifest changes reported. | Supplied task return. |
| Exact targeted command, after dependency restoration | Node `22.23.2` and `22.15.0`: each 209 pass / 0 fail / 2 Windows-specific skips. | `node --test tests/issue7-probe-safety.test.mjs tests/issue7-readiness-safety.test.mjs tests/issue7-secretid-safety.test.mjs tests/vault-runtime.test.mjs tests/vault-runtime-api.test.mjs tests/vault-bootstrap.test.mjs tests/vault-bootstrap-api.test.mjs tests/vault-bootstrap-integration.test.mjs tests/fixture-https-client.test.mjs`. Test Specialist task returns; raw logs unavailable. |
| `node tests/vault-bootstrap.playwright.mjs` | PASS on both Node versions. | Supplied task return; raw logs unavailable. |
| `npm test` | PASS: 75 TAP Node tests plus browser regressions. | Supplied task return; no raw output retained. |
| `node tests/full-smoke-test.mjs` | PASS on the isolated synthetic technical matrix; earlier b60 task report also recorded the same smoke result. | Does **not** establish actual role invocations, ordered workflow or live-server acceptance. |
| CI query | No runs found for b60, per supplied task return. | No CI pass or run link. |

**Status distinction at the b60 handoff:** product-code checks above passed for the exact b60 SHA, but overall Issue/loop/workflow acceptance was **BLOCKED**. The synthetic smoke is not the diagram or actual ordered agent execution. CEO → Secretary scope acknowledgment and Secretary → Research return were coordinator-reported, but raw traces/event receipts were unavailable. Secretary → Documentation Analyst lacked explicit same-ID ownership acceptance; Developer Agent 1 returned a provenance report without explicit acceptance. Lead → Senior explicit acceptance was reported. Platform Manager → Development Manager/Test Specialist were direct supported tasks in that conversation. These gaps are not converted into completed handoffs. Actual live-server acceptance and remote persistence were unverified. Tombstone retention remains an unbounded risk; no live Vault or policy test was supplied.

No raw Test Specialist logs, CI run, or event receipts are available. The reporting helper and command-center reads were unavailable during this documentation task; see the linked run record for exact connection failures. Issue #7 remains OPEN per coordinator; #19 is excluded. No PR, merge, issue closure, cleanup, release or deployment. Release-candidate SHA, full release smoke, explicit Tester and Platform Manager sign-offs at one SHA before `develop` → `master`, verified merge SHA, new tag/target SHA, release URL and release notes remain untested. These wiki changes are not in b60; any new commit requires retesting the resulting exact SHA.

In an earlier snapshot, Lead Developer first flagged link/fragment issues. Documentation Analyst corrected those links and the unique-heading check passed. Development Manager later reported that Lead Developer cleared that specific corrected snapshot. Subsequent Test Specialist/final-evidence additions created a newer working diff. Lead Developer was then actually invoked for fresh task `lead-review-docs-reconcile-snapshots` and returned **ACCEPT** for the whole three-file reconciliation diff then present, with no findings. This direct tool result verified diff-check, three-path scope and 20 in-scope fragment links/unique heading slugs. No raw API event/receipt, review fingerprint/hash or separate artifact was supplied. That ACCEPT does not cover later edits. As of this follow-up's post-edit DA handoff, the language-only changes form a newer three-file working diff awaiting fresh review; the next review task will be routed after these edits. This post-edit diff is not claimed reviewed. See [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Link fragment correction — 2026-11-29|link fragment correction]] and [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Snapshot-language follow-up — 2026-11-29|snapshot-language follow-up]].

## Final documentation review — 2026-11-29

Development Manager's supplied report says Lead Developer cleared the **specific earlier snapshot** after Documentation Analyst corrected link fragments and the unique-heading check passed. That clearance is manager-reported history, not a raw review artifact or live event, and no review event, fingerprint/hash or clearance taskId was supplied.

The cleared snapshot was the corrected three-page wiki diff for `Brain/wiki/index/Workflows.md`, this issue specification, and [[workflows/loops/issue-7-dm-delivery-pretest-20261128|the run record]]. It is distinct from both the earlier `lead-review-docs-ce581` correction requirement and historical `issue7-review-docs-1e13` review. It also does not cover later Test Specialist result additions or final-evidence additions.

After those additions and reconciliation, Lead Developer was actually invoked for fresh read-only task `lead-review-docs-reconcile-snapshots` under the same parent request and returned **ACCEPT** for the whole three-file diff then present, no line-specific findings. The direct tool result verified `git diff --check`, exactly the three authorized paths, and 20 in-scope fragment links/unique heading slugs. This has no raw API event/receipt, fingerprint/hash or separate artifact. It is not a claim that the later edits in this update are reviewed.

At the end of the earlier final-documentation-review handoff, that post-update working diff was awaiting a fresh Lead Developer review. This snapshot-language follow-up then changed wording in the three wiki pages; at that follow-up's post-edit DA handoff, the resulting uncommitted working diff awaited a new review task. No Lead Developer review of that diff was claimed at that handoff. No commit or push occurred in that task. The then-latest Test Specialist **BLOCKED** verdict on ce581 was separate. A later documentation commit would create a new SHA and require exact-SHA retesting.

## Historical Test Specialist reruns — ce581 — 2026-11-29

Historical ce581 evidence; the newer b60, ea157346 and 9aa reports supersede this section's former current-status wording. Preserve the earlier SHA's results and evidence limits as history.

Coordinator-supplied Test Specialist results apply to exact pushed/tested SHA `ce5817933a9c7e352aa702d23f87422cb0e9e4c7` on `feature/7-vault-approle-kv2`. The coordinator reported the remote head independently verified at this SHA at that historical check. Documentation Analyst locally confirmed workspace `HEAD` and the existing `origin/feature/7-vault-approle-kv2` tracking ref both equaled it at that task's check; no fetch was performed. Neither observation establishes present remote or workspace state. Source branch `develop`; independent feature PR target `develop`. Results are reports, not tests run by this page owner. Raw Test Specialist transcript/logs and temporary raw-output path were unavailable; no artifact path is inferred.

| Test Specialist task | Reported result | Evidence boundary |
|---|---|---|
| `test-docs-ce5817` | The supplied report says it found stale DOC-01 documentation on this SHA; the coordinator reports the correction was included in the `ce581` commit. | Coordinator-supplied report summary; direct report/event/raw artifact unavailable here. This owner did not independently verify the finding or correction. |
| `test-full-suite-ce5817` | Clean isolated Windows, Node `22.23.2`: targeted 209 pass / 0 fail / 2 skip; additional admin-auth/start-launcher checks 14 pass / 0 fail / 3 POSIX skips; Vault bootstrap Playwright PASS; `npm test` PASS (75 Node tests plus browser regressions); isolated full-smoke PASS for technical synthetic matrix only, not actual role execution. | Coordinator-supplied result. Raw output path unavailable. `gh run list --commit ...` returned empty per coordinator; no remote CI pass. |
| `test-node-22-15-ce5817` | Node `v22.15.0`: targeted 211 tests, 209 pass / 0 fail / 2 skip; Vault bootstrap Playwright PASS. The executable existed under Test Specialist's temp path; no download/install. | Coordinator-supplied bounded local result. No Node 22.15.0 remote CI run or certification. Raw log path unavailable. |

Chronology from the supplied summaries: `test-docs-ce5817` reported stale DOC-01 text on this SHA; the coordinator says the correction was included in `ce581`; the later same-SHA `test-full-suite-ce5817` report did not report DOC-01, and `test-node-22-15-ce5817` reported a targeted pass. This does not independently verify the original finding, correction, or guarantee absence beyond those reports. Only exact test command supplied was `npm test`; targeted/additional/Playwright/smoke command strings and raw output path were unavailable. At the historical ce581 snapshot, the overall Test Specialist verdict was **BLOCKED**. Aggregate technical checks passing did not establish independent acceptance or full ordered role execution. The coordinator reported no remote CI result; its `gh run list --commit ...` query returned empty. The earlier claims that no Node `22.15.0` run existed or no tests were run describe earlier snapshots only and are superseded by later task results. Any later documentation commit requires exact-SHA retesting.

### Historical AC result alignment — ce581

The ce581 reports did not provide criterion-by-criterion outcomes. Therefore the aggregate pass counts are recorded as technical test evidence only; **no AC-01–AC-07 was marked accepted** at that snapshot. Each AC's individual outcome remains unverified pending mapped evidence and overall workflow gates.

| AC | Reported evidence at ce581 | Criterion verdict at that snapshot |
|---|---|---|
| AC-01 | Aggregate targeted suite reported PASS; no per-criterion mapping. | Not independently accepted; criterion-specific result unavailable. |
| AC-02 | Aggregate targeted suite and admin-auth/start-launcher subset reported PASS; no per-criterion mapping. | Not independently accepted; criterion-specific result unavailable. |
| AC-03 | Aggregate suite and Vault bootstrap Playwright reported PASS; no TLS-case mapping supplied. | Not independently accepted; criterion-specific result unavailable. |
| AC-04 | Aggregate suite and Vault bootstrap Playwright reported PASS; no restart/denial/recovery mapping supplied. | Not independently accepted; criterion-specific result unavailable. |
| AC-05 | Aggregate targeted suite reported PASS; retention/tombstone risk remains and no per-criterion mapping supplied. | Not independently accepted; retention-risk reconciliation still needed. |
| AC-06 | Admin-auth/start-launcher subset reported PASS; no interface/scope regression mapping supplied. | Not independently accepted; criterion-specific result unavailable. |
| AC-07 | `npm test`, Vault bootstrap Playwright and synthetic-matrix full-smoke reported PASS; no actual role execution or live Vault. | Not independently accepted at ce581; full ordered workflow was BLOCKED. |

The historical `ce581` full-suite/Node 22.15.0 task results are preserved in [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Historical Test Specialist reruns ce581 2026-11-29|historical reruns]]; the ordered handoff matrix is in the [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Ordered handoffs — evidence, not fleet acceptance|run record]]. The latest reported Test Specialist verdict is [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Test Specialist failure at 9aa 2026-11-29|TESTING FAILED on 9aa]]. Tombstone retention remains an explicit documented risk requiring requirement reconciliation; no policy tuning or live Vault evidence is claimed. Issue #7 is reported OPEN; #19 is excluded. No PR, merge, issue closure, cleanup, release or deployment. Release candidate/smoke/sign-offs, verified merge SHA, new tag/target SHA, release URL and release notes remain untested.

## Earlier final handoff reconciliation snapshot — 2026-11-29 (superseded by later reports)

The inspected local reporter snapshot records the direct Test Specialist acknowledgment `83e34512-6c12-4e6f-aa38-664db2452d9c` and **BLOCKED** recheck result `24b91d30-905c-48d8-893d-44b67ae97530` for `issue7-live-doc-recheck-1e13`; Development Manager accepted the return in `4ad8a447-761a-439a-8288-caee83ef6dc5`. Pinned `/health`, `/` and `/api/state` returned HTTP 200; wrong pin, missing certificate and hostname mismatch were rejected in callback negatives. This bounded evidence is not full live-server acceptance. The recheck did not rerun the original suite; its raw logs and the original tester report are unavailable. Original `test-pushed-sha-1e13` results are attributed to Platform Manager relay `aad6ba3d-b825-4de9-8913-26c2523347a9`.

The [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Ordered handoffs — evidence, not fleet acceptance|handoff matrix]] separates direct events from coordinator-attributed returns: missing explicit Research, Senior and Developer acceptance was blocked in that snapshot; CEO/Secretary scope was reported blocked, and earlier mismatched/insecure evidence is not accepted. This earlier snapshot does not prove complete ordered role execution. The three wiki files were uncommitted in the pre-`9d371760` snapshot; they were subsequently recorded in commit `9d371760` (push and remote status not independently verified at that time). Its `1e13` test report and Node `22.15.0` unverified statement are historical; the historical `ce581` Node `22.15.0` rerun above superseded that statement for its snapshot. The latest reported result is [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Test Specialist failure at 9aa 2026-11-29|TESTING FAILED on 9aa]]; remote CI and full live-server acceptance are unverified. No acceptance or release is approved.

## Historical Test Specialist report — 2026-11-28 (superseded by 2026-11-29 reruns)

Development Manager relayed the Test Specialist report for task `test-pushed-sha-1e13`: exact tested remote SHA (report-attributed as pushed) [`1e13dacfc1e1583e7e36cca871c6875ef4f8810f`](https://github.com/ictnet-solutions/stoiq/commit/1e13dacfc1e1583e7e36cca871c6875ef4f8810f), verdict **BLOCKED**. Reported clean isolated Windows Node `22.23.2` results: targeted Issue #7 checks **223 passed / 0 failed / 5 skipped**; `npm test` **PASS** (75 Node tests and browser regressions); `vault-bootstrap` Playwright **PASS**; isolated full smoke **PASS**, not workflow acceptance. Only exact command supplied is `npm test`; targeted, `vault-bootstrap` Playwright and isolated full-smoke command strings and raw report/log paths were not supplied. The report is linked in the [[workflows/loops/issue-7-dm-delivery-pretest-20261128#test-specialist-pushed-sha-1e13-report|run record]] by task attribution and tested commit; raw report artifact remains unavailable locally.

At the time of this historical report, the verdict was **BLOCKED** on `1e13dacfc1e1583e7e36cca871c6875ef4f8810f`; it did not accept that candidate. The later bounded endpoint recheck did not clear the ordered-handoff or overall live-server acceptance gates. Its statement that Windows Node `22.15.0` was unverified is superseded by the local targeted `test-node-22-15-ce5817` result above; remote CI remains unverified. Source branch `develop`; feature branch `feature/7-vault-approle-kv2`; independent PR target `develop`; recorded source SHA `ebf42b4e977adf05394ac0a3d34c2f3b29a6efbb`. No PR, merge, release approval or publication is claimed.

## Lead Developer review and bounded documentation recheck — 2026-11-28

The Development Manager supplied Lead Developer review `issue7-review-docs-1e13`, which found that the acceptance mapping and current pending gates were stale: they implied independent testing on `1e13` had not occurred. The review artifact was not available locally. This correction distinguishes reported testing activity from its **BLOCKED** verdict and from acceptance, which was not granted.

The supplied Test Specialist result for bounded task `issue7-live-doc-recheck-1e13` is **BLOCKED**. It reports pinned live `/health` and `/api/state` requests returning HTTP 200, with a wrong pin and hostname mismatch rejected. The supplied original tester account says the earlier endpoint failure was reported before local endpoint restoration; this attribution was not independently verified from a raw report. The bounded recheck did not rerun earlier tests and does not change the earlier **BLOCKED** verdict for SHA `1e13dacfc1e1583e7e36cca871c6875ef4f8810f`.

At that recheck, three wiki documents were uncommitted: `Brain/wiki/index/Workflows.md`, this issue specification, and [[workflows/loops/issue-7-dm-delivery-pretest-20261128|the run record]]. The raw full command, logs, and Test Specialist artifact were unavailable. At that recheck Windows Node `22.15.0`, remote CI, and required ordered handoffs were unverified or blocked. Endpoint checks are not full live-server or workflow acceptance. Per-criterion evidence remained unavailable then. Retest is required on a later committed, documented candidate SHA before any acceptance.

## Research clarification — 2026-11-28

**2026-12-02 revision:** The user-selected non-destructive Issue #7 contract supersedes the historical cleanup instruction below. Probe versions remain under each key's existing retention settings; no probe version or metadata is deleted or destroyed, and existing tombstones remain. The number of random keys is not bounded by per-key retention. See [the runtime contract](../../../../docs/vault-runtime.md); this is not live or independent acceptance evidence.

The assigning user supplied these verified Research Analyst facts for this clarification. HashiCorp's [AppRole API](https://developer.hashicorp.com/vault/api-docs/auth/approle) and [KV v2 API](https://developer.hashicorp.com/vault/api-docs/secret/kv/kv-v2) were fetched successfully (HTTP 200); no live Vault was queried. This updates the current specification where it conflicts with the earlier safety proposal below. The final research approval/revision artifact is still not supplied; this note is not a new approval.

- **SecretID:** AppRole login consumes a use and does not report remaining uses. The application cannot detect finite-use SecretIDs. Persist only after the operator explicitly asserts the SecretID is reusable/unlimited; that assertion is not technically guaranteed. Validation may consume a use. If protected persistence fails, the prior protected credential remains, but the consumed external use cannot be restored.
- **KV v2 probe cleanup:** destroy only the exact owned version, preserve other versions, and leave the tombstone. Never use metadata DELETE: it has no CAS and would destroy all versions. Unbounded tombstone retention remains a risk; retention tuning and policy changes are outside this no-policy-change scope.
- **Readiness/restart:** restart returns the runtime to locked state until fresh unlock. Unlock does not guarantee readiness; a KV request may still fail permissions. HTTP 401/403 makes readiness unavailable; token or system-health success alone is not proof of KV access. The candidate check described in this research snapshot targets the exact read-only path `secret/data/stoiq/health-probe/readiness-absent` and expects 404; that does not prove access to arbitrary KV paths or live policies.
- **Implementation boundary:** these are research facts and test requirements, not proof that the candidate inspected in the dirty `cb66792c7a3990435e1cd9060842fb343d40353b` baseline snapshot implemented them or passed acceptance. Same-process recovery and restart behavior must remain distinct in documentation and tests.

## Safety milestone findings — 2026-11-28

The `issue7-safety-findings-record` assignment supplies these results; original worker reports, test logs and live command-center events were not available to this documentation owner. They are reported milestones, not independently verified acceptance. See [[workflows/loops/issue-7-dm-delivery-pretest-20261128|run record]] for task IDs and evidence limits.

- **SecretID:** synthetic evidence shows single-use validation consumes the candidate, and a persistence failure cannot restore its external use. No fix is reported. The earlier `node --test tests/issue7-secretid-safety.test.mjs tests/vault-runtime.test.mjs` result was 89 passed, before the readiness modification.
- **Probe:** the Senior Developer reports 2/2 probe tests passed, but retention is still unbounded and uncertain writes are not recoverable. Worker acknowledgments were not visible.
- **Readiness at the safety-findings handoff:** initial tests reported 3 passed and 5 failed. A then-dirty readiness patch was followed by scoped review findings of in-flight probe and unbounded denied-response regressions. The developer reported remediation and combined 131 passed, adjacent 4 passed, 0 failed. At that handoff review and independent testing were pending and process-restart permissions were unproven. See the later [[#Research clarification — 2026-11-28|research clarification]] and [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Test Specialist failure at 9aa 2026-11-29|9aa result]]; neither retrospectively accepts that patch.
- **Testing gate at the safety-findings handoff:** Test Specialist's planning task ran zero product tests; Windows Node `22.15.0` was unavailable and `22.23.2` available. Earlier independent **TESTING FAILED** applied to its earlier SHA only. At that handoff final exact-SHA independent verdict, full smoke, CI and sign-offs were pending.

At the earlier safety-findings record intake, verified local HEAD was `cb66792c7a3990435e1cd9060842fb343d40353b` on `feature/7-vault-approle-kv2`, with a dirty worktree; the reported dirty-patch tests could not be attributed to that commit alone. Source was `develop` at branch point `ebf42b4e977adf05394ac0a3d34c2f3b29a6efbb`; independent feature PR target was `develop`. Parent `dm-issue7-safety-fixes` remained blocked. Assignment reported #7 open, #8 closed, #19 open and no PR; no live refresh was possible. No commit, push or merge was performed by that owner. See the supplied [[#Final delivery evidence — 2026-06-01|final delivery evidence]] below for the reported tested SHA. The supplied record does not establish chronological order between that evidence and these November 28 findings.

## Final delivery evidence — 2026-06-01

The Platform Manager/coordinator supplied results for exact HEAD `442f93a158a1754766f360beb4642c389496f2af`, branch `feature/7-vault-approle-kv2`, Windows, Node `v22.23.2`. The workspace was clean before tests. The supplied date label `2026-06-01` is retained; although this section follows the November 28 findings in page order, the supplied material does not establish their actual chronological relationship. These results are distinct-SHA delivery evidence and do not alter the historical review, research, or publication limitations.

| Check | Supplied result | Scope and limitation |
|---|---|---|
| `npm test` | PASS, exit 0. | Full project test script completed, including `test:loops` independent smoke and Playwright suites. No aggregate count supplied. This is not independent Code Develop Loop acceptance. |
| `node --test tests\issue7-secretid-safety.test.mjs tests\issue7-probe-safety.test.mjs tests\issue7-readiness-safety.test.mjs tests\vault-runtime.test.mjs tests\vault-runtime-api.test.mjs tests\vault-bootstrap.test.mjs tests\vault-bootstrap-api.test.mjs tests\vault-bootstrap-integration.test.mjs tests\fixture-https-client.test.mjs` | 211 total: 209 passed, 2 skipped, 0 failed. | Exact tested SHA as above; evidence supplied by coordinator, not rerun by Documentation Analyst. |
| `node tests\vault-bootstrap.playwright.mjs` | PASS. | Exact tested SHA as above; coordinator-supplied. |
| `node tests\full-smoke-test.mjs` | PASS for its isolated command-center matrix. | No actual inter-agent invocations, change-specific importer workflows, or live-server acceptance claimed. Not complete Test Specialist / diagram acceptance. |

Test Specialist's verdict on this exact SHA was **BLOCKED** for missing ordered-handoff and documentation-handoff evidence. Independent acceptance remains blocked on this SHA. Therefore local project checks pass, but the independent acceptance gate and complete inter-agent/live-server workflow smoke are not passed. Windows Node `22.15.0` was not verified locally; the configured CI matrix uses Windows Node `22.15.0` and `22.23.2`, but remote CI was not run. A docs commit changes the candidate SHA; Test Specialist must validate that committed SHA before acceptance or publication.

Branch traceability: source branch `develop`; `git merge-base HEAD origin/develop` verified as `ebf42b4e977adf05394ac0a3d34c2f3b29a6efbb`; feature branch `feature/7-vault-approle-kv2`; independent feature PR target `develop`. The tested SHA and clean-before-tests state are coordinator-supplied. The supplied delivery evidence reports Issue #7 open, but no live GitHub refresh occurred, so its current status is unverified. No issue closure, push, PR, merge, cleanup, release, or deployment occurred. Issue #19 remains out of scope. Final Research Analyst approval and release authorization are not established by this evidence.

Reporting trace: the Development Manager's parent-session evidence confirms exactly one `Send-LoopReport.ps1 -Kind prompt` attempt for the valid requestId; it failed with the exact error `Loop reporting failed: HTTP  Unable to connect to the remote server`. No other helper event/message attempt for that valid ID is recorded. Per the Development Manager's assignment, earlier task records document an invalid requestId rejected during local parameter binding and a separate earlier direct TLS POST to `https://localhost:4173/api/agent-events` that failed to connect. Their source artifacts were not re-reviewed here; these are historical claims, not attempts in this follow-up. No GET/event read, event receipt, or persistence is claimed. See [[workflows/loops/issue-7-dm-delivery-pretest-20261128|run record]] for attribution.

## Earlier safety follow-up — superseded where it conflicts with Research clarification (2026-11-28)

Lead Developer assigned requestId `c7c32fc7-6596-42cb-8b5a-8fd171d81e7d`, taskId `issue7-safety-documentation`, parent `dm-issue7-safety-fixes`. Documentation Analyst owns this wiki-only pre-final-test update; it authorizes neither implementation nor publication. These are acceptance requirements to verify, not a claim that a design or implementation has passed.

The requirements and test matrix in this historical section are superseded by the Research clarification above wherever they demand a non-consuming login, durable probe recovery, bounded tombstone retention, or readiness solely from restart/unlock. Preserve them as history, not current guidance.

- **SecretID:** require an explicit operator assertion of reusable/unlimited before persistence. Explain that the application cannot detect finite-use IDs and that login validation may consume a use. Test that failed persistence retains the prior protected value; do not claim it restores a consumed Vault use.
- **Probe lifecycle:** verify exact-version destruction and preservation of concurrent versions, leave tombstones, and never call metadata DELETE. Document unbounded retention as a residual risk; retention tuning and Vault policy changes are out of scope here.
- **Readiness:** restart must leave the runtime locked until fresh unlock. Test KV 401/403 as unavailable and require fresh KV evidence for recovery; do not treat restart, unlock, token lookup, or system health alone as KV permission proof.
- **Security:** use synthetic fixtures only. Fail closed on authorization, TLS, trust, path and uncertain cleanup failures; redact credentials, tokens and secret values from UI, responses, errors, logs and wiki evidence.

### Required synthetic testing matrix

| Area | Cases and evidence required |
|---|---|
| SecretID handling | Show operator assertion is required before persistence; document login use consumption and undetectable finite-use IDs; test validation/persistence failure and prior protected-value preservation without claiming use restoration. |
| Probe cleanup | Verify exact owned-version destroy, concurrent-version preservation and tombstone retention; assert metadata DELETE is never called. Record unbounded retention risk; no retention-bound claim or tuning in this scope. |
| Readiness | KV 401/403 denial stays unavailable despite token/system-health success; restart is locked until fresh unlock; after unlock, verify a fresh KV request can still fail permissions and only fresh successful KV evidence restores readiness. |
| Boundaries | Authenticated API, unauthorized access, path restrictions, TLS trust/hostname failure, redaction and no plaintext fallback; no arbitrary CRUD or Issue #19 scope. |
| Regression and smoke | Independent Test Specialist runs applicable targeted checks and full smoke on the final committed exact SHA, recording commands, environment, outcomes, skips and artifacts; required Windows Node `22.15.0` availability remains a prior blocker. |

At that iteration start the worktree was clean on `feature/7-vault-approle-kv2` at baseline `cb66792c7a3990435e1cd9060842fb343d40353b`, five commits ahead of its remote-tracking ref. `git merge-base HEAD origin/develop` then confirmed source `develop` SHA `ebf42b4e977adf05394ac0a3d34c2f3b29a6efbb`; the independent feature PR target is `develop`. No current remote persistence is inferred. That assignment supplied #7 and #19 OPEN, #8 CLOSED and no PR; these were not rechecked live in that task. The preceding independent verdict was **TESTING FAILED** for its earlier SHA, not a final PASS for that baseline or later changes.

The supplied assignment does not include final Research Analyst approval, a safe-protocol decision, an independent new-head verdict or release authorization. Lead Developer should request source verification through the coordinator and route design and testing; Platform Manager owns any governance change. Complete documentation before final exact-SHA testing; later edits require retesting. See [[workflows/loops/issue-7-dm-delivery-pretest-20261128|run record]] and [[Workflows|workflow MOC]].

## Identity, decision, and boundary

- Repository: `ictnet-solutions/stoiq`.
- Historical GitHub issue check: [#7](https://github.com/ictnet-solutions/stoiq/issues/7), title **Vault safe bootstrap and bounded secret management**, state **OPEN**, label `enhancement`; current state has not been refreshed.
- Historical issue checks: #8 **CLOSED**, #19 **OPEN**; current states unrefreshed. Issue #19 is out of this Issue #7 delivery/PR; its own scope identifies the Issue #7 runtime consumer as a dependency, not authorization to implement #19 here.
- This record is a specification and trace of a candidate, not an independent acceptance verdict.
- At that historical handoff, a separate final research approval/revision record was not supplied. The later scoped Platform Manager decision and its missing raw revision evidence are recorded above; do not infer broader approval.
- Hard bounds: no live-Vault access, production use, deployment, or real credential handling is authorized or evidenced. Use synthetic/local evidence only if separately run and report its limits. Do not store credentials, tokens, secret values, or personal data in this wiki.
- The reviewed `docs/vault-runtime.md` describes Issue #8's protected AppRole store as the credential source and Issue #7 as the bounded KV v2 consumer. It explicitly excludes broad configuration migration, Vault administration, arbitrary HTTP CRUD, and Issue #19 TLS integration.

## Historical branch and candidate provenance

- **Historical follow-up, superseded 2026-11-28:** implementation candidate `1db9f056dcddcb4ae8c9f2d9b63a11bf68d04fe1`; the branch was clean and four commits ahead of its remote-tracking ref before that documentation update. Those four commits were not pushed at that handoff. Any later wiki-only commit changes HEAD and requires exact-new-head acceptance; that snapshot recorded runtime fixes at `1db9f056...`. The details immediately below describe earlier snapshots, not current HEAD or a current ahead count.
- Workspace: `C:\Users\user\Documents\development\stoiq-development\code-development-branches\issue-7-vault-approle-kv2`.
- Source branch: `develop`; actual branch point / source SHA: `ebf42b4e977adf05394ac0a3d34c2f3b29a6efbb` (`git merge-base HEAD origin/develop`). The local `develop` ref was behind at `8d449ba0954ea37cd84b7900d49505948076f6d5`, previously mistaken for the branch point.
- Feature branch: `feature/7-vault-approle-kv2`; Issue #7 native Development link verified with `gh issue develop 7 --repo ictnet-solutions/stoiq --list`.
- PR target: `develop` (top-level feature policy). `gh pr list --head feature/7-vault-approle-kv2 --state all` returned no PR.
- Candidate HEAD: `ec097343f4a71a7fff6cb36a9b409c6e889bc54f`, branch `feature/7-vault-approle-kv2`; worktree was clean and branch reported two commits ahead of `origin/feature/7-vault-approle-kv2`. Do not infer the remote contains this SHA.
- Candidate commits: `7fe96eaf365db9a84c51d465aecb43b5b91c44c5` (`feat(vault): add bounded AppRole KV v2 runtime`) and `ec097343f4a71a7fff6cb36a9b409c6e889bc54f` (`[#7] Fix Vault probe exact-version cleanup`).
- Candidate delta to the remote feature branch: 24 paths, 2,793 insertions, 65 deletions. Relevant implementation/doc/test paths include `vault-runtime.mjs`, `agent-command-server.mjs`, `administration.html`, `docs/vault-runtime.md`, `docs/vault-bootstrap.md`, `.github/workflows/vault-bootstrap-ci.yml`, `tests/vault-runtime.test.mjs`, and `tests/vault-runtime-api.test.mjs`; see Git for the complete exact diff.

## Historical acceptance mapping — requirements versus evidence status

The requirements below are mapped to the Issue #7 source and candidate paths. “Candidate present” means only that the named paths/commits exist; it is not proof of behavior. The latest supplied verdict is **TESTING FAILED** on 9aa; the earlier ea157 **BLOCKED** verdict is historical. Aggregate pass claims in this matrix refer to historical reports, not a complete 9aa matrix. No criterion-level result matrix was supplied, so no AC is marked accepted. See [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Test Specialist failure at 9aa 2026-11-29|the latest run record]].

| ID | Testable requirement | Candidate source/evidence path | Current status and required evidence |
|---|---|---|---|
| AC-01 | Authenticate using the Issue #8 protected AppRole credential source; require operator assertion that a SecretID is reusable/unlimited before persistence; disclose that the app cannot detect finite-use IDs and login validation can consume a use. Restrict KV v2 access beneath `secret/stoiq/`; no plaintext fallback or broad migration. | `vault-runtime.mjs`; `docs/vault-runtime.md`; `vault-bootstrap.mjs` (Issue #8 source); HashiCorp AppRole API | Aggregate checks reported pass; no AC-specific evidence supplied. Not independently accepted. No technical guarantee of SecretID reuse is possible from this contract. |
| AC-02 | Keep credentials and Vault token in process memory only; do not expose secrets through UI, HTTP status, logs, health responses, or errors. | `vault-runtime.mjs`; `agent-command-server.mjs`; `administration.html`; `tests/vault-runtime-api.test.mjs` | Aggregate checks reported pass; no AC-specific redaction/authorization evidence supplied. Not independently accepted. |
| AC-03 | Use verified HTTPS with system trust roots and hostname checks; fail closed when trust prerequisites or transport validation fail. | `vault-runtime.mjs`; `tests/vault-runtime.test.mjs`; synthetic TLS fixtures | Aggregate checks reported pass; no AC-specific TLS-case evidence supplied. Not independently accepted. |
| AC-04 | Periodic readiness checks are read-only and fail closed; after restart remain locked until fresh unlock; KV 401/403 makes readiness unavailable and only fresh successful KV evidence restores readiness. The candidate's synthetic read check is `secret/data/stoiq/health-probe/readiness-absent` expecting 404. | `vault-runtime.mjs`; `docs/vault-runtime.md`; runtime/API tests | Aggregate checks reported pass; no AC-specific restart/denial/recovery evidence supplied. Not independently accepted. This synthetic path does not prove live policy or arbitrary-path access. |
| AC-05 | Probe creates a fresh child with CAS 0, verifies ownership, destroys only the exact owned version, preserves all concurrent versions, leaves the tombstone, and never calls metadata DELETE. | `vault-runtime.mjs`; `tests/vault-runtime.test.mjs`; `tests/vault-runtime-api.test.mjs`; HashiCorp KV v2 API | Aggregate checks reported pass; no AC-specific cleanup evidence supplied. Not independently accepted. Unbounded tombstone retention remains a documented risk; metadata DELETE and retention-policy changes are outside this scope. |
| AC-06 | Provide only bounded internal read/write operations and the authenticated operator probe; no arbitrary HTTP secret CRUD or Issue #19 TLS-key consumer. | `vault-runtime.mjs`; `agent-command-server.mjs`; `administration.html`; `docs/vault-runtime.md` | Admin-auth/start-launcher subset reported pass; no AC-specific interface/scope evidence supplied. Not independently accepted. |
| AC-07 | Document operational boundaries and test with synthetic fixtures; do not use live Vault, production, or deployment evidence as a substitute for local acceptance. | `docs/vault-runtime.md`; `docs/vault-bootstrap.md`; `.github/workflows/vault-bootstrap-ci.yml`; tests | `npm test`, Vault bootstrap Playwright and isolated synthetic-matrix smoke reported pass; actual role execution, live Vault and full workflow acceptance remain unverified. Not independently accepted. |

The source `docs/vault-runtime.md` records an earlier local Windows CI-sequence result and synthetic browser-contract evidence, while explicitly distinguishing it from independent exact-commit acceptance. This handoff did not reproduce or attribute those results to `ec097343...`; they are not current test evidence here.

## Historical technical approach, tests, documentation, rollback

- Preserve the bounded runtime design described in `docs/vault-runtime.md`: trusted in-process consumption of the Issue #8 credential store, fail-closed verified TLS, process-memory runtime state, read-only readiness checks, and explicit isolated probe with exact-version cleanup.
- Keep Issue #19 network setup/TLS integration separate. Do not expand this scope to migrations, broad Vault administration, policy edits, arbitrary CRUD, live service checks, or deployment.
- Independent test plan: start from a clean checkout of exact candidate SHA; verify all ACs above with synthetic fixtures; include runtime, API authorization/redaction, TLS trust/hostname failure, restart/outage/readiness, CAS/path bounds, exact owned-version cleanup, and concurrent-write preservation; run applicable repository regression and configured CI; report exact commands, environment, outcomes, and artifacts. Do not mark unrun checks as passed.
- Documentation plan: keep this issue specification, the run record, and [[Workflows]] aligned with any returned exact-SHA test result. Preserve GitHub issue/body and raw implementation sources unchanged.
- Rollback: no operation was performed. If a candidate defect is found, route it to Lead Developer for a scoped source-branch fix and retest the new exact head. Do not revert, deploy, rotate, or mutate live Vault state as part of this documentation assignment.

## Historical review, local validation and blockers — 2026-11-28 (superseded by current gates)

The following is supplied by Lead Developer in the `dm-delivery` follow-up, not a directly inspected review or tester artifact. Ask the coordinator for the original Senior Developer review, Test Specialist report and final approved research revision. No live command-center reconciliation was possible.

- Senior Developer reviewed pre-test documentation commit `2c027bfac5ead5a37028893a673cbe47569aa098` and found P1s: a single-use SecretID may be consumed before protected storage; probe cleanup uncertainty and per-leaf tombstones are not recoverable/bounded; a failed probe could leave readiness green; UI lacked a persistent red outage banner.
- Commit `1db9f056dcddcb4ae8c9f2d9b63a11bf68d04fe1` implements bounded runtime redline after failed probe and conspicuous UI outage banner, plus bounded polling/timeout and retries. Its exact paths: `vault-runtime.mjs`, `administration.html`, `tests/vault-bootstrap.playwright.mjs`, `tests/vault-runtime-api.test.mjs`, `tests/vault-runtime.test.mjs`. At that delivery follow-up the SecretID and durable cleanup design blockers were reported unresolved; see the superseding [[#Research clarification — 2026-11-28|research clarification]].
- Historical design questions at that review: validate operator SecretIDs with finite uses without consuming required credentials before protected persistence; recover exact probe cleanup durably and bound metadata retention without deleting concurrent versions. Test failed-probe redline, persistent banner, timeout/retries, recovery and concurrent writes. Whether successful token/sys-health polling could restore readiness while KV permission failures continue was a risk in that snapshot. Where these earlier proposals conflict, the [[#Research clarification — 2026-11-28|research clarification]] supersedes them; it does not supply final research approval.
- Lead Developer reports local Node `24.21.0` integration checks on `1db9f056...`: `node --test tests/vault-runtime.test.mjs tests/vault-runtime-api.test.mjs tests/vault-bootstrap.test.mjs tests/vault-bootstrap-api.test.mjs tests/vault-bootstrap-integration.test.mjs tests/fixture-https-client.test.mjs` — 124 passed, 0 failed, 2 skipped; `node tests/vault-bootstrap.playwright.mjs` — PASS; `git diff --check` — PASS. These are not independent acceptance.
- Independent Test Specialist, as reported by Lead Developer, tested only `2c027bfac5ead5a37028893a673cbe47569aa098` in a clean Windows x64 checkout using Node `22.23.2`: targeted 138 passed, 0 failed, 5 skipped; `npm test` full smoke failed at the unrelated `tests/loops.playwright.mjs` TLS/health URL stage. Required Windows Node `22.15.0` was unavailable. Verdict **TESTING FAILED**, not sign-off. At the `1db9f056...` delivery follow-up no independent exact-SHA test of that commit was supplied and full smoke had not passed at that handoff. Later [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Historical Test Specialist reruns ce581 2026-11-29|ce581]] and [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Final Test Specialist return — 2026-11-29|b60]] reports include isolated technical smoke passes, not full workflow acceptance; [[workflows/loops/issue-7-dm-delivery-pretest-20261128#Test Specialist failure at 9aa 2026-11-29|9aa]] smoke was not run.

## Historical pending gates — 9aa and next candidate

1. **TESTING FAILED** on 9aa for DOC-ISSUE7-STATUS-01; 9aa targeted results and the incomplete matrix are recorded in the run record. The ea157 **BLOCKED** verdict is historical to ea157.
2. Development Manager routes this correction for independent review and coordinates any separately authorized candidate publication; Test Specialist must retest the resulting exact SHA. The coordinator reports no `gh run list` runs and pending commit status with zero statuses for 9aa; CI is unverified, not passed.
3. Ordered handoffs, live-server acceptance and reporting remain blocked or unverified. No live Vault/policy proof. Tombstone retention remains an unbounded risk requiring requirement reconciliation.
4. #7 remains OPEN per coordinator; #19 excluded. No PR, merge, issue closure, cleanup, release or deployment is evidenced for this task. Release-candidate SHA, full release smoke, explicit Tester and Platform Manager sign-offs at one SHA before `develop` → `master`, verified merge SHA, new tag/target SHA, release URL and release notes remain untested.

## Historical pending gates — ce581 (superseded by b60, ea157346 and 9aa)

1. Lead Developer and appropriate reviewers verify the operator assertion, exact-version-only cleanup, no metadata DELETE, KV-denial and restart behavior in implementation/tests. Retention remains an explicit residual risk; do not silently expand into policy/retention tuning.
2. Test Specialist summaries for exact SHA `ce5817933a9c7e352aa702d23f87422cb0e9e4c7`: `test-docs-ce5817` reported a stale DOC-01 statement; the coordinator says its correction was included in `ce581`; the later `test-full-suite-ce5817` report on the same SHA did not report DOC-01, and `test-node-22-15-ce5817` reported a local targeted PASS. This chronology is coordinator-attributed and not independently verified beyond the supplied summaries. Node `22.23.2` aggregate checks are also coordinator-attributed. At that historical snapshot, the overall Test Specialist verdict was **BLOCKED**, despite technical checks reported PASS. The coordinator reported the remote head independently verified at `ce581...` as of that check; this owner only checked local `HEAD` and the tracking ref and did not fetch. No remote CI result was available; the coordinator reported `gh run list --commit ...` returned empty. Any later commit requires exact-SHA retesting.
3. Verify approved research, required CI/reviews and authorization. The `1e13dacfc1e1583e7e36cca871c6875ef4f8810f` report and the statement that current remote state was unverified were historical to the earlier follow-up. The coordinator's `ce581` remote-head verification was also a historical check only; neither establishes current remote status or CI. No PR, merge, issue closure or cleanup is evidenced. Feature PR target remains `develop`; no publication or release gates passed.
4. No live Vault, production, deployment or Issue #19 work. Release requires a separate candidate on `develop`, full smoke and explicit Tester and Platform Manager sign-offs before a `develop` → `master` PR; verified merge, tag target, release URL and notes remain absent.

## Historical pre-test gates (superseded 2026-11-28)

1. Independent Test Specialist verdict for exact SHA `ec097343f4a71a7fff6cb36a9b409c6e889bc54f`, with criterion-level results and failure evidence.
2. At the `ec097343f4a71a7fff6cb36a9b409c6e889bc54f` pre-test snapshot, the branch reported two commits ahead; remote persistence at that snapshot was not established.
3. Only after exact-head PASS and required review/CI, Lead Developer may proceed with an authorized feature PR targeting `develop`; PR, merge and closure are not authorized or completed by this documentation handoff.
4. No live-Vault, production, deployment, Issue #19 implementation, release, or publication gate is claimed or authorized here.

See [[workflows/loops/issue-7-dm-delivery-pretest-20261128|pre-test documentation handoff]] and [[Workflows|workflow MOC]].
