---
title: "Issue #25 — Git workflow policy and branch/release reconciliation"
type: issue-specification
owner: "documentation-analyst"
status: "completed: PR #26 merged to develop; issue closed"
github_issue: 25
source_paths:
  - "2026-12-05 original user authorization: requestId issue-25-git-workflow-20261205-1404; taskId issue-25-platform-customization"
  - "2026-12-05 Research Analyst bounded report: requestId issue-25-git-workflow-20261205-1404; taskId issue-25-platform-config-research (reviewed by Platform Manager)"
  - "2026-12-05 Platform Manager operational decision: requestId issue-25-git-workflow-20261205-1404; taskId issue-25-platform-documentation; command-center message event af4c65a1-c679-4081-9c5c-073c1a68ef90"
  - "2026-12-05 Platform Manager documentation assignment: requestId issue-25-git-workflow-20261205-1404; taskId issue-25-platform-documentation-final"
  - "2026-12-05 Platform Manager command-center assignment message event 851493ff-df06-49a2-8335-7df29d4317da"
  - "2026-12-05 correction assignment: requestId issue-25-git-workflow-20261205-1404; taskId issue-25-platform-documentation-correction; command-center message event e5ef2035-74e2-45f8-a93d-13c40510b4b6"
  - "2026-12-05 Test Specialist result supplied for taskId issue-25-platform-smoke-final; raw report not supplied"
  - "2026-12-05 Platform Manager assignment and attributed latest Test Specialist result: /api/events message e9f6aa70-2b2c-4b13-bafe-131a37418ced; taskId issue-25-platform-doc-sync"
  - "2026-12-05 prior MOC correction assignment: requestId issue-25-git-workflow-20261205-1404; taskId issue-25-platform-moc-correction"
  - "2026-12-05 latest Test Specialist invocation: requestId issue-25-git-workflow-20261205-1404; taskId issue-25-platform-smoke-post-docs"
  - "2026-12-05 current wiki consistency correction: requestId issue-25-git-workflow-20261205-1404; taskId issue-25-platform-wiki-consistency"
  - "2026-12-05 final wiki-result assignment and attributed Test Specialist result: /api/events message b4b103b2-0512-4286-9f75-4f9d8b06eec2; taskId issue-25-platform-doc-final-result; Test Specialist taskId issue-25-platform-smoke-final-wiki"
  - "2026-12-05 live command-center /api/events read; related event IDs recorded in the run record"
  - "2026-12-05 user report: manual Windows test on fresh dedicated checkout at cec676daf4800066222a666bd8a1b2e7687b65f6; raw console not available to Documentation Analyst; user reports it was supplied to coordinator"
  - "2026-12-05 coordinator-observed Test Specialist result relayed in history correction assignment: requestId issue-25-git-workflow-20261205-1404; taskId issue-25-independent-exact-sha-acceptance-20261205; ISSUE25-DOC-01"
  - "2026-12-05 user assignment: requestId issue-25-git-workflow-20261205-1404; taskId issue-25-documentation-inventory-correction-20261205"
  - "2026-12-05 Research Analyst evidence return to Secretary: requestId issue-25-git-workflow-20261205-1404; taskId issue-25-secretary-evidence-coordination-20261205; direct invocation/return, no event/API receipt"
  - "2026-12-05 Research Analyst production-source verification returned to Secretary: requestId issue-25-git-workflow-20261205-1404; child taskId issue-25-research-production-source-20261205; coordinator-relayed read-only committed-source result, no event/API receipt supplied"
  - "2026-12-05 Secretary-to-Documentation Analyst assignment: requestId issue-25-git-workflow-20261205-1404; taskId issue-25-secretary-documentation-source-record-20261205"
  - "2026-12-05 Documentation Analyst correction: requestId issue-25-git-workflow-20261205-1404; taskId issue-25-secretary-docs-correction-20261205"
  - "2026-12-05 user assignment: requestId issue-25-git-workflow-20261205-1404; taskId issue-25-history-wiki-record-20261205"
  - "2026-12-05 Test Specialist handoff-matrix task events: assignment 62b16eab-43b3-4819-a9d7-88185ea10acf; prompt 74280407-ba46-4a09-b773-f3cc3efada5f; working ce8fb753-fc51-49da-ac5e-f1cb1eba74d8; return e309d034-6fec-4c73-8c17-32cdc1cd7d89; terminal 7b91288e-fd69-49ae-aba8-85699dbe7c47; Platform Manager receipt 803e2228-87be-4e83-88ae-6a3b89e68024"
  - "2026-12-05 Platform Manager retrospective relay events verified from /api/events: 10ef3b28-4d3e-47d6-a2ab-b1d6ecd69aa6; 62d32631-80ea-4a32-812e-15deee3b0372; ee6ca95a-2984-486c-a2ff-801a14a8a78b; 2aa966e3-4456-4ad6-bb2a-5858d81f858e; a9a3ebfe-ee9f-4a18-993a-4dfa509df6dc; 79e9f631-9572-4317-968d-ddf2e4552507; aa3d9050-ece4-4a84-9f6a-afadab0b44ec"
  - ".github/instructions/branch-release-policy.instructions.md (read-only; requester/Platform Manager-owned customization)"
  - "Brain/Requirements/STOIQ_Git_Workflow.md (read-only; requester-owned source)"
  - "GIT_STRATEGY.md (read-only; requester-owned source)"
  - "docs/STOIQ_Development_Agent_Governance.md (read-only; requester-owned source)"
  - ".github/workflows/ci.yml (read-only; requester-owned)"
related:
  - "[[Fleet Coordination]]"
  - "[[Workflows]]"
  - "[[workflows/loops/issue-25-git-workflow-reconcile-20261205|Issue #25 documentation run — 2026-12-05]]"
status_detail: "Feature acceptance passed, PR #26 merged to develop, and Issue #25 closed. Production release, settings changes and deployment were not performed."
labels: "Unknown; verified label query was not supplied and no GitHub write was made."
created: 2026-12-05
updated: 2026-12-06
---

# Issue #25 — Git workflow policy and branch/release reconciliation

**Closure, 2026-12-06:** [PR #26](https://github.com/ictnet-solutions/stoiq/pull/26) merged into `develop` at `45a09e023d244322d7f078280e1e80d2868f7503`, and [Issue #25](https://github.com/ictnet-solutions/stoiq/issues/25) is closed. Independent feature acceptance passed for head `d2d0baabcd543215fbb0e84464495c97c23800a8`; CI passed. The following dated sections preserve historical evidence and are not current status. See [[workflows/loops/issue-25-git-workflow-reconcile-20261205#User-authorized Issue #25 closure record — 2026-12-06|closure record]].

## Intake, ownership, and current decision

- Parent requestId: `issue-25-git-workflow-20261205-1404`.
- Documentation taskIds to date include `issue-25-documentation-inventory-correction-20261205`, `issue-25-documentation-history-correction-20261205`, `issue-25-secretary-docs-correction-20261205`, `issue-25-secretary-documentation-source-record-20261205`, and this task `issue-25-history-wiki-record-20261205`. Test Specialist tasks include `issue-25-independent-exact-sha-acceptance-20261205` (`ISSUE25-DOC-01`, **TESTING FAILED**) and the latest `issue-25-history-matrix-verification-20261205` (**BLOCKED**; event trail recorded below). Raw Tester reports were not supplied to Documentation Analyst. Prior linked tasks: `issue-25-platform-doc-final-result`, `issue-25-platform-smoke-final-wiki`, `issue-25-platform-wiki-consistency`, `issue-25-platform-moc-correction`, `issue-25-platform-doc-sync`, `issue-25-platform-documentation-correction`, and `issue-25-platform-documentation-final`.
- Coordinator: Platform Manager. Documentation Analyst owns this wiki specification/run record and the linked Fleet Coordination/MOC edits only.
- The earlier documentation retry authorized wiki-only edits. The later user request, "let get it passed and merged", authorizes the Issue #25 feature PR and merge to `develop` subject to required gates; it does not authorize production release, repository settings, deployment, branch cleanup, or an issue comment.
- This is a local wiki specification for existing Issue #25. No GitHub issue was created or changed by Documentation Analyst. The prior Test Specialist/coordinator read reported issue comments `0`, no parent, and native branch linkage; this correction did not independently repeat those GitHub reads. Zero issue comments is separate from the original user's direct chat authorization and does not negate it.
- **Authorization and decision:** the original user chat authorized scoped Issue #25 customization under requestId `issue-25-git-workflow-20261205-1404`, taskId `issue-25-platform-customization`. Platform Manager reviewed Research Analyst's bounded report (taskId `issue-25-platform-config-research`) and recorded operational decision **APPROVED** for GitHub repository `default_branch` as the production release configuration source; allow only `master` or `main`, current value `master`, and fail closed otherwise. The decision is recorded in Platform Manager message event `af4c65a1-c679-4081-9c5c-073c1a68ef90` under taskId `issue-25-platform-documentation`.
- This scoped authorization and operational decision do not establish a GitHub issue-comment approval or exact-SHA test acceptance. Current recorded candidate is `cec676daf4800066222a666bd8a1b2e7687b65f6`; the supplied independent verdict is **TESTING FAILED** due to stale inventory, with the required inter-agent handoff matrix unverified. The user separately reports manual Windows test results on a fresh checkout of that SHA; those are not Test Specialist execution or acceptance. Feature PR and merge remain pending required gates; production release, settings and deployment remain unauthorized. Preserve prior fixed-`master` wording as dated history, not current guidance.

### Current candidate evidence — 2026-12-05

- At the prior inventory correction: workspace `..\code-development-branches\issue-25-git-workflow-reconcile`, branch `issue-25-git-workflow-reconcile`, HEAD `cec676daf4800066222a666bd8a1b2e7687b65f6`. Before those edits, `git status --short` showed only the unrelated modification `tests/canvas-isolation.acceptance.mjs`.
- `git diff --name-only origin/develop...HEAD` at that SHA returned 28 committed paths. The previous 27-path count was a dated `b490dcb0a7ec71b7f03a008bad1b15016b1aa066` dirty-worktree snapshot. The later change to `tests/full-smoke-test.mjs` added that path to the candidate diff; `git diff b490dcb0..cec676d -- tests/full-smoke-test.mjs` reports `M`. The full command output inventory is recorded in [[workflows/loops/issue-25-git-workflow-reconcile-20261205|the run record]].
- User reports a manual run by `windows-test1` on a fresh dedicated checkout of `cec676daf4800066222a666bd8a1b2e7687b65f6`:
  - `node --test tests\canvas-isolation-readiness.test.mjs tests\fixture-https-client.test.mjs` — 8 passed, 0 failed.
  - `node tests\full-smoke-test.mjs` — isolated fixture PASS; 14 agents; API/SSE/UI/persistence checks; 25 state loads (average 9.184 ms, maximum 11.6642 ms); 12 writes (average 10.9195 ms, maximum 12.0786 ms); 8 config links.
- The process-environment allowlist and fixture-key-only SPKI behavior are user-reported, not independently inspected here. Raw console not available to Documentation Analyst; user reports full console supplied to coordinator. Do not describe the user-reported run as Test Specialist execution, inter-agent invocation, live-server acceptance, browser CA/hostname validation, or OS egress isolation.
- Independent Test Specialist result supplied for `cec676d`: **TESTING FAILED** because the inventory was stale; the required inter-agent handoff matrix was not verified. No aggregate row counts or raw report were supplied. Independent acceptance, feature PR, and merge remain pending.
- These results apply to `cec676daf4800066222a666bd8a1b2e7687b65f6` only. The prior inventory correction created uncommitted wiki edits and had no new SHA; those edits were not accepted by the results. Any later commit requires a fresh exact-SHA independent retest.

### Current policy and attribution correction — 2026-12-05

- Test Specialist task `issue-25-matrix-policy-reconcile-20261205` retracted its earlier categorical original/contemporaneous agent-to-agent transport and Senior Developer requirements; no such contemporaneity rule was found. Actual ACK `94948c1a-8d38-43fe-a9d2-ace41712364c`, return `b3c2d707-6570-4e1d-b444-f8b6aaa99d58`, bounded-task terminal `ec3513dc-6b20-4d07-842b-d9104204714a`, and Platform Manager receipt `c0f83435-8fff-47d7-b4f5-c4cbfccb80d4` were read from `/api/events`. Result **BLOCKED** for underlying first-hand invocation evidence and complete ordered acceptance, not a new smoke test or acceptance.
- `.github/skills/full-smoke-test/SKILL.md:25,38-39` requires assignment, recipient acknowledgment, results and transport records in command-center history. `.github/instructions/agent-fleet.instructions.md:44,52-53` permits attributed coordinator relay with a supported actual invocation and genuine first same-requestId/taskId acceptance. Retrospective event timestamps establish record time, not execution time; a message alone does not establish a passed edge. Underlying actual assignment, invocation, first acceptance, result and return need evidence.
- Senior Developer is between Lead and Developer Agents 1–3 on assignment and return; a single registered developer can be assigned directly by Lead. Approved multi-workstream allocation depends on actual scoped independent work. The separate coordinator-mediated developer offline-check task is **not** proof of the original smoke implementer.
- Development Manager task `issue-25-implementation-attribution-20261205` returned **BLOCKED** on the evidence available then: original implementer, invocation route, first ACK and implementation result were not available to that assessment; Lead confirmed that evidence gap. Manager result `f325934c-9bbe-4a8b-a149-e563f22ca838`, blocked status `aae00cae-5b57-459f-9149-c3d3714e7dea`, and Platform Manager receipt `4dc7f67c-61cf-4d7d-bf8e-821b8c0ae40a` were read from `/api/events`. Later transcript evidence identifies the actual direct Lead → Developer Agent 1 route and is recorded below; it does not erase the earlier blocked result.
- Full ordered workflow requires actual owners, statuses and results through completion. Prior Tester exact-SHA verdict remains **TESTING FAILED**; uncommitted wiki corrections lack a new SHA and independent retest. User-reported `windows-test1` 8/8 and isolated-fixture smoke PASS apply only to `cec676daf4800066222a666bd8a1b2e7687b65f6` and are not Tester execution. Branch-protection query HTTP 403 leaves enforcement unverified. No publication or release gates have been completed.
- [[workflows/loops/issue-25-git-workflow-reconcile-20261205|Run record]] contains the task acknowledgment, validation and next-owner details. Platform Manager should recover original invocation and first-response evidence, coordinate stable-candidate independent retest and linked documentation, and relay action follow-up to Secretary without duplicate assignment.

### Historical handoff-history correction — 2026-12-05

- The user assigned this wiki-only correction under parent requestId `issue-25-git-workflow-20261205-1404`, taskId `issue-25-history-wiki-record-20261205`. The request authorizes recording actual handoff/status evidence, not commit, push, PR, or merge.
- The Platform Manager's retrospective, attributed messages were sent through the normal-TLS `Send-LoopReport.ps1` transport and verified from `/api/events`. Event references and reported routes:

  | Reported route/context | Message event |
  | --- | --- |
  | CEO → Secretary | `10ef3b28-4d3e-47d6-a2ab-b1d6ecd69aa6` |
  | Secretary → Research Analyst | `62d32631-80ea-4a32-812e-15deee3b0372` |
  | Secretary → Documentation Analyst | `ee6ca95a-2984-486c-a2ff-801a14a8a78b` |
  | Platform Manager → Development Manager/Lead | `2aa966e3-4456-4ad6-bb2a-5858d81f858e` |
  | Lead → developer, coordinator-mediated | `a9a3ebfe-ee9f-4a18-993a-4dfa509df6dc` |
  | Tester previous failure | `79e9f631-9572-4317-968d-ddf2e4552507` |
  | Ordered workflow incomplete sequence | `aa3d9050-ece4-4a84-9f6a-afadab0b44ec` |

- These are retrospective Platform Manager relays, not contemporaneous original agent-to-agent transport. A relayed message does not prove that the original route was actually invoked or acknowledged at the time.
- Test Specialist task `issue-25-history-matrix-verification-20261205` was actually invoked and returned **BLOCKED**. Recorded lifecycle trail: assignment `62b16eab-43b3-4819-a9d7-88185ea10acf`; Tester prompt `74280407-ba46-4a09-b773-f3cc3efada5f`; working `ce8fb753-fc51-49da-ac5e-f1cb1eba74d8`; return `e309d034-6fec-4c73-8c17-32cdc1cd7d89`; Tester bounded-task terminal `7b91288e-fd69-49ae-aba8-85699dbe7c47`; Platform Manager receipt `803e2228-87be-4e83-88ae-6a3b89e68024`.
- Historical Tester report treated original handoff transport as unverified and the Senior Developer path as blocked; its categorical policy interpretation was subsequently retracted above. The complete ordered workflow remains incomplete. The exact-SHA prior verdict at `cec676daf4800066222a666bd8a1b2e7687b65f6` remains **TESTING FAILED** for stale inventory; the later matrix task is **BLOCKED**, not a pass or replacement acceptance. User-reported Windows focused tests (8/8) and isolated-fixture smoke at that SHA remain separately attributed and do not satisfy Tester acceptance.
- The later registered-developer child-exit checks concern a separate task, not implementation attribution. The original implementation route was direct Lead → Developer Agent 1 without a Senior intermediary; this is a real historical routing gap. Later retrospective Senior/Lead review is not proof that the original route was different or that it was retroactively repaired.
- Candidate commit remains `cec676daf4800066222a666bd8a1b2e7687b65f6`; these wiki edits are uncommitted and dirty the worktree. No later SHA was created or tested. Any commit changes the tested state and requires fresh exact-SHA acceptance.
- No PR/merge authority is added by this assignment. No commit, push, PR, or merge occurred. Feature PR/merge remain gated; release candidate SHA, full-smoke PASS, same-SHA Tester and Platform Manager sign-offs, release PR, verified merge SHA, new tag/target SHA, release URL and release notes remain untested or absent.

### Research evidence reconciliation — 2026-12-05

- Research Analyst returned evidence to the Secretary under requestId `issue-25-git-workflow-20261205-1404`, taskId `issue-25-secretary-evidence-coordination-20261205`, through direct invocation/return. No command-center event/API receipt was supplied. The report states that `.github/instructions/branch-release-policy.instructions.md` §§ “Feature development” and “Release promotion” and `Brain/Requirements/STOIQ_Git_Workflow.md` document gates at `cec676daf4800066222a666bd8a1b2e7687b65f6`.
- Research reported a production-target conflict without identifying the exact conflicting instruction. The coordinator subsequently checked both named candidate sources, which allow configured `master` or `main`; the report did not establish a conflict in those candidate files. The approved reconciliation remains the policy decision.
- Research reports `origin/develop` at `b490dcb0a7ec71b7f03a008bad1b15016b1aa066` and 28 paths in `git diff --name-only origin/develop...HEAD` at the candidate SHA. The historical 27 count remains an earlier dirty-worktree snapshot: 23 non-wiki plus four wiki paths, not a commit inventory. The separate current uncommitted `tests/canvas-isolation.acceptance.mjs` change is not part of that committed 28-path count.
- Existing runner results remain user-reported. Research checked their attribution/wording, not test execution; runner PASS details do not replace independent Tester acceptance. The separately attributed Test Specialist verdict remains **TESTING FAILED**: 5 groups passed, 1 failed, 4 blocked/unverified, with stale inventory and the required inter-agent handoff matrix unverified. The raw Tester report was not found in sources examined; this correction verifies neither test execution nor an event receipt.
- This correction's verified local state and change scope are recorded in the linked run record. The current wiki edits are uncommitted and create no tested SHA. No parent acceptance or readiness declaration is made.

### Additional Research Analyst source finding — 2026-12-05

- Secretary relayed the actual Research Analyst invocation/result, child taskId `issue-25-research-production-source-20261205`, under parent requestId `issue-25-git-workflow-20261205-1404`. The Analyst described this as read-only committed-source verification. The result was returned to the Secretary; no command-center event/API receipt was supplied. These are attributed report references, not a claim that Documentation Analyst re-ran the source verification.
- Research reported a historical-source conflict, citing `Brain/Requirements/STOIQ_Git_Workflow.md` lines 23, 27, 29, and 34 and `GIT_STRATEGY.md` lines 3, 5, 25, and 31. The report did not identify a source revision, and these line references do not establish that claim at candidate `cec676d`: both candidate files allow configured `master` or `main`.
- Reported candidate-policy finding: `.github/instructions/branch-release-policy.instructions.md` lines 16–26 uses repository `default_branch`, permits `master` or `main`, and fails closed. This is a candidate policy description only; it is not evidence that the policy is merged, enforced, or that the live production target is settled. User approval recorded elsewhere in this Issue #25 record is not technical acceptance.
- The coordinator's `gh repo view ictnet-solutions/stoiq --json defaultBranchRef --jq '.defaultBranchRef.name'` returned `master` on 2026-12-05. This does not establish protection: the Research Analyst's branch-protection query returned HTTP 403, so enforcement remains unknown.

## Summary and background

Use `develop` as the top-level feature source and feature PR target. For a child issue, use the latest parent feature branch as both source and PR target. Resolve the production release branch from GitHub `default_branch`, allow only `master` or `main`, verify the named remote ref, and fail closed when unavailable or invalid. A branch name does not prove branch protection.

The Test Specialist reported that `defaultBranchRef` was `master` and remote `master` existed at `7fd37f32d18de5e79ea772bdb7121d8ac79532c5`; this is attributed historical read evidence, not a guarantee of the current setting/ref. Recheck before any release PR and merge. The protection query returned HTTP 403; protection is unverified.

### Affected-surface and ownership inventory

Historical snapshot at `b490dcb0a7ec71b7f03a008bad1b15016b1aa066`: 23 non-wiki paths (19 Platform Manager customization plus 4 requester-owned) and 4 Documentation Analyst wiki paths, or 27 total in that dirty worktree. This is not the current committed inventory. At `cec676daf4800066222a666bd8a1b2e7687b65f6`, `git diff --name-only origin/develop...HEAD` returned 28 committed paths: the same 23 non-wiki paths, 4 wiki paths and the additional `tests/full-smoke-test.mjs` diff path (the later change is `M` against `b490dcb`). Documentation Analyst made no edits to the 23 non-wiki paths. The exact 28-path listing and the separate uncommitted wiki correction are in the linked run record.

**Platform Manager customization (19 paths; original user authorization is recorded; operational production-branch decision is APPROVED):**

1. `.github/agents/CEO.agent.md`
2. `.github/agents/documentation-analyst.agent.md`
3. `.github/agents/lead-developer.agent.md`
4. `.github/agents/platform-manager.agent.md`
5. `.github/agents/research-analyst.agent.md`
6. `.github/agents/secretary.agent.md`
7. `.github/agents/test-specialist.agent.md`
8. `.github/copilot-instructions.md`
9. `.github/instructions/agent-fleet.instructions.md`
10. `.github/instructions/branch-release-policy.instructions.md`
11. `.github/instructions/development.instructions.md`
12. `.github/prompts/code-develop-loop.prompt.md`
13. `.github/skills/code-develop-loop/SKILL.md`
14. `.github/skills/code-develop-loop/references/diagram-contract.md`
15. `.github/skills/code-develop-loop/references/issue-specification.md`
16. `.github/skills/code-develop-loop/references/run-record.md`
17. `.github/skills/development/SKILL.md`
18. `.github/skills/full-smoke-test/SKILL.md`
19. `.github/skills/github-repository-setup/SKILL.md`

**Requester-owned paths; do not edit in this task:**

- `.github/workflows/ci.yml` — user-owned CI workflow, outside customization ownership.
- `Brain/Requirements/STOIQ_Git_Workflow.md` — canonical source; its current text calls the Issue #25 reconciliation approved.
- `GIT_STRATEGY.md` — supplemental workflow source; it describes configured `master`/`main` and uses `master` illustratively in its Git graph.
- `docs/STOIQ_Development_Agent_Governance.md` — supplemental governance source; it describes the configured `master`/`main` rule.

The source ownership split is explicit: requester owns the three non-customization source documents and CI file; Platform Manager owns only the 19 customization paths; Documentation Analyst owns only `Brain/wiki/**`.

### Provenance, limitations, and historical correction

1. `Brain/wiki/workflows/Fleet Coordination.md` previously named fixed `develop` → `master` at its branch guidance (former lines 118, 135, 143). This wiki task updates those statements to the configured-branch rule and preserves their former wording as dated history below. Other source documents are not silently changed or declared superseded.
2. Authorization provenance is recorded: direct user chat authorized the scoped customization (requestId `issue-25-git-workflow-20261205-1404`, taskId `issue-25-platform-customization`); Platform Manager reviewed the bounded Research Analyst report and recorded operational decision **APPROVED** in event `af4c65a1-c679-4081-9c5c-073c1a68ef90` (taskId `issue-25-platform-documentation`). Issue comments `0` is separate and does not negate that authorization. The earlier wiki wording that approval was disputed or absent was inaccurate and is corrected by this dated update.
3. This operational approval does not prove issue-comment approval or exact-SHA acceptance. The `f63ce` **TESTING FAILED: 13 PASS / 2 FAIL / 9 BLOCKED** result is historical. Current candidate evidence and the supplied `ISSUE25-DOC-01` **TESTING FAILED** verdict are recorded at the top of this specification; the separate user-reported runner results are not independent acceptance. The later user request authorizes the feature PR and merge to `develop` after required gates, not production release, settings or deployment.
4. The current policy must not infer branch protection from the configured name. The Test Specialist reported a protection query HTTP 403; verification is blocked.
5. No verified labels query, raw final smoke report, issue comment, PR, merge, release URL, tag, or deployment evidence was supplied. Do not invent these.

## Testable acceptance criteria

- [ ] AC-01: Fleet Coordination describes top-level and child source/PR-target rules separately and resolves production target via GitHub `default_branch`, allowlisted to `master`/`main`, with remote-ref verification and fail-closed behavior.
- [ ] AC-02: prior fixed-`master` wiki guidance is preserved as dated history; current MOC links to this specification and run record; all local wiki links resolve.
- [ ] AC-03: the committed `cec676d` inventory is recorded as 28 paths (19 customization, 4 requester-owned, 4 wiki, and the changed `tests/full-smoke-test.mjs` path); the earlier 27-path `b490dcb` dirty-worktree count is labeled historical. No non-wiki requester/customization path is edited by Documentation Analyst; supplied sources remain separate and unchanged.
- [ ] AC-04: cleanup remains opt-in, audited, fail-closed, reversible, and child-dependency-safe; no cleanup occurs during this task.
- [ ] AC-05: feature and release PRs, merges, issue closure, branch/workspace cleanup, settings, tags/releases, and deployment retain separate authorities and evidence gates.
- [ ] AC-06: record the exact tested/candidate SHA, independent verdict, full-smoke result, and every blocked gate without implying exact-commit acceptance.
- [ ] AC-07: release readiness requires a stable exact `develop` candidate, full-smoke PASS, explicit Test Specialist and Platform Manager sign-offs for that same SHA, then an authorized release PR `develop` → resolved production branch; verify merge SHA before a new tag, release URL, and notes. No such gate is complete here.

## Technical approach and owner boundaries

1. Reconcile only the wiki Fleet Coordination statements and add linked Issue #25 specification/run records and MOC entries.
2. Keep the 19 customized `.github` paths and the four requester-owned files listed above unchanged in this task. The original user authorization and Platform Manager operational decision are recorded; no further Research Analyst approval is needed for this scoped decision.
3. Do not create a GitHub issue/comment, edit policy source files, or certify approval/publication. No dependency change or migration is proposed.

## Test plan and evidence

| Criterion | Check | Evidence/result |
| --- | --- | --- |
| AC-01 / AC-02 | Review Fleet Coordination branch/release text and MOC links; validate local links | Documentation Analyst local verification after edits; result recorded in run record |
| AC-03 | Compare `git diff --name-only origin/develop...HEAD` and `git status` | At `cec676d`, the committed inventory is 28 paths (23 non-wiki + 4 wiki + `tests/full-smoke-test.mjs`); 27 at `b490dcb` is dated history. This wiki task leaves all non-wiki paths untouched |
| AC-04 | Review cleanup policy text and actual operations | Policy/documentation only; cleanup execution blocked/not authorized |
| AC-05 / AC-07 | Review exact-SHA and independent approval/publication gates | Textual gates only; no PR, merge, tag/release, settings, or deployment |
| Earlier candidate smoke | Test Specialist independent matrix, historical | **TESTING FAILED: 8 PASS / 1 FAIL / 10 BLOCKED** for taskId `issue-25-platform-smoke-final`; superseded as current verdict by the later result below |
| Superseded candidate smoke | Platform Manager-attributed result in assignment event `e9f6aa70-2b2c-4b13-bafe-131a37418ced` | **TESTING BLOCKED: 15 PASS / 0 FAIL / 8 BLOCKED** on dirty worktree at HEAD `b490dcb0a7ec71b7f03a008bad1b15016b1aa066`; DOC-25-1 later cleared; dated history only |
| Earlier candidate smoke | Platform Manager result message event `b4b103b2-0512-4286-9f75-4f9d8b06eec2`; Test Specialist taskId `issue-25-platform-smoke-final-wiki` | **TESTING FAILED: 5 PASS / 1 FAIL / 9 BLOCKED across 15 checks** on dirty 27-path worktree at branch `issue-25-git-workflow-reconcile`, HEAD `b490dcb0a7ec71b7f03a008bad1b15016b1aa066`; not clean-commit acceptance |
| Prior exact-head smoke (historical) | Platform Manager's returned Test Specialist task `issue-25-final-sha-acceptance-20261205` | **TESTING FAILED: 13 PASS / 2 FAIL / 9 BLOCKED** on pushed SHA `f63ce0439b3b04820fd7b65222d46e90d8ca765d`; superseded as the latest candidate |
| User-reported Windows tests | User report for fresh dedicated checkout at `cec676daf4800066222a666bd8a1b2e7687b65f6` | Two focused Node tests: 8 pass/0 fail; full-smoke runner: isolated fixture PASS and reported metrics documented above. Not Tester execution or independent acceptance; raw console not available to Documentation Analyst; user reports it was supplied to coordinator |
| Latest independent candidate finding | Coordinator directly invoked Test Specialist under requestId `issue-25-git-workflow-20261205-1404`, taskId `issue-25-independent-exact-sha-acceptance-20261205`; Tester explicitly acknowledged both IDs and returned `ISSUE25-DOC-01` for `cec676daf4800066222a666bd8a1b2e7687b65f6`, as relayed in the correction assignment | **TESTING FAILED**: 5 check groups passed, 1 failed, 4 blocked/unverified; stale inventory, required inter-agent handoff matrix not verified. Raw Tester report not provided to Documentation Analyst; independent acceptance, feature PR and merge pending |

Historical result supplied for the earlier final task: static frontmatter/links and `git diff --check` PASS; read-only live health/root/assets/state and SSE snapshot PASS; isolated reporting helper 131 contract checks PASS. Its single Medium failure was DOC-25-1: fixed-master statements and missing Issue #25 MOC/record for configured `default_branch`. A later Tester result cleared DOC-25-1; later dated results record DOC-25-2 and the `f63ce` failures. The `cec676d` finding and separate user-reported runner evidence are recorded above.

Earlier blockers included browser checks, shared API-write/history, persistence/restart, ordered handoffs, cleanup execution and branch protection. The earlier 8/1/10 result was user-supplied, not verified by a matching event readback. The 15/0/8, 5/1/9 and 13/2/9 results are dated historical results; see the linked run record for the current candidate finding and evidence limits.

### Superseded independent result — 2026-12-05

The prior Test Specialist invocation taskId `issue-25-platform-smoke-post-docs` was coordinator-attributed as **TESTING BLOCKED: 15 PASS / 0 FAIL / 8 BLOCKED**. It reported DOC-25-1 cleared. It ran before the MOC correction and later dated results, so it is historical only. Its complete raw report and hash manifest remain unavailable.

Prior reported PASS included exact workspace/branch/HEAD/status and 27-path inventory; `git diff --check`; frontmatter, pre-correction MOC targets and Issue #25 links; configured `default_branch=master` and remote SHA `7fd37f32d18de5e79ea772bdb7121d8ac79532c5`; source/target rules, native issue linkage, authorization/approval provenance, cleanup/conflict-matrix documentation, read-only health/root/state/SSE snapshot, helper 131 contract checks, and no prohibited Git operations. Prior blocks included exact-SHA release smoke/sign-offs; absent Playwright; shared API writes/history and restart/persistence mutation; real ordered handoffs/live reporting writes; branch protection HTTP 403; cleanup not authorized on a dirty candidate; and live result/terminal writes prohibited. This prior result did not validate the then-final MOC text.

### Earlier independent result — 2026-12-05

The Platform Manager's assignment/result message event `b4b103b2-0512-4286-9f75-4f9d8b06eec2` reports that Test Specialist task `issue-25-platform-smoke-final-wiki` directly acknowledged parent requestId `issue-25-git-workflow-20261205-1404` and taskId `issue-25-platform-doc-final-result`. The attributed result is **TESTING FAILED: 5 PASS / 1 FAIL / 9 BLOCKED across 15 checks**. Candidate branch/observed HEAD: `issue-25-git-workflow-reconcile` / `b490dcb0a7ec71b7f03a008bad1b15016b1aa066`; the dirty 27-path worktree was tested, not a clean commit. No exact-commit acceptance.

**Five PASS checks (reported):** candidate identity/branch/status; source/target rules and `default_branch=master`/remote ref; DOC-25-1 cleared; `git diff --check` and whitespace; isolated reporting-helper 131 contract checks.

**One FAIL at the tested snapshot:** DOC-25-2 — Workflows MOC contained missing targets `workflows/issues/issue-8-vault-current-user-bootstrap` and `workflows/loops/issue-8-delivery-ordered-smoke-block`; both target checks were false. After that result, the user authorized separate source verification and repair. Both historical pages and their exact ordered-smoke task were verified in commit `9308b81edca0555a388610d9820439c5b770f043`. The MOC links to current Issue #8 specification and run-history pages; the subsequent targeted Test Specialist retest reported both links resolve. This does not change the prior full-smoke verdict or establish exact-commit acceptance.

**Nine BLOCKED checks:** live health/root/state/SSE timed out; Playwright absent; shared API writes/history and live result reporting prohibited; restart/persistence mutation not run; performance unavailable; actual ordered handoffs not run; branch protection query HTTP 403; cleanup not authorized and candidate dirty; exact-SHA release gates impossible. No application/customization defect is claimed.

The Test Specialist ran before that documentation update. The **TESTING BLOCKED: 15 PASS / 0 FAIL / 8 BLOCKED**, **TESTING FAILED: 5 PASS / 1 FAIL / 9 BLOCKED**, and earlier **8 PASS / 1 FAIL / 10 BLOCKED** results are historical; later `f63ce` and current `cec676d` evidence are recorded above and in the linked run record.

## Branch, PR, and release plan

- Repository: `ictnet-solutions/stoiq`.
- Top-level source branch: `develop`; actual branch-point SHA: not supplied/verified.
- Existing feature branch/proposal: `issue-25-git-workflow-reconcile`; workspace path verified in the linked run record. Actual branch-point SHA is not supplied/verified.
- Proposed feature PR target: `develop`, subject to exact-head independent Tester PASS and all approvals. No PR was created.
- Native Issue #25 branch linkage: Test Specialist reported `gh issue develop 25 --list` confirmed the branch; not independently rechecked in this documentation task.
- Reported release default at test time: `master`; re-resolve `default_branch` and remote ref before any future release. Branch protection remains unverified (HTTP 403).
- No release candidate was designated. The verified documentation-workspace HEAD is `cec676daf4800066222a666bd8a1b2e7687b65f6`; it is not an accepted release candidate. Independent testing reports TESTING FAILED due stale inventory, and explicit same-SHA Tester and Platform Manager release-readiness sign-offs are absent.
- No issue creation/comment, commit/push, PR, merge, issue closure, branch/workspace cleanup, settings change, tag/release, or deployment was performed or authorized by this wiki task.

## Cleanup, audit, recovery, rollback

Cleanup requires separate explicit authorization. Before any cleanup, audit and record exact issue/branch/workspace/target, PR and merge state, child dependencies, local and remote SHAs, `git worktree list`, and `git status --porcelain --untracked-files=all`; preserve evidence and recovery references first. If checks are unavailable/ambiguous, or work is dirty, staged, untracked, unmerged, local-only, shared, or needed, stop. Never reset, stash, force-remove/delete, rewrite, or clean automatically. Exclude `develop`, `master`, `main`, resolved production, protected/shared, and current source/target branches.

After top-level merge into `develop`, issue closure still needs authorization; exact-branch deletion needs separate authorization and clean-state audit. A child may close only after integration into its latest parent; retain its parent issue/branch. Retain the child workspace until changes are verified in `develop`, the child issue is closed, no follow-up remains, and the workspace is clean. Record actor/date/commands/audited state/SHAs/merge and child evidence/recovery reference, then verify the result. Uncertain local-only work stays intact.

This documentation-only rollback is limited to the four wiki paths listed in the run record. Pre-edit SHA-256 values for the modified pre-existing wiki pages are recorded there; restore only their prior text with a reviewed inverse wiki edit. Do not use reset/clean or touch the other 23 pre-existing user/customization paths.

## Follow-up and next owner

- Platform Manager: address remaining blocked tests under separately authorized scope; continue only separately authorized validation/publication gates. The scoped user authorization and operational decision are already recorded.
- Requester: decide/reconcile requester-owned source documents and CI as needed; Documentation Analyst will not edit them.
- Secretary: receive action follow-up for DOC-25-2; historical source verification and local MOC link repair are complete under the user's separate authorization. No duplicate Research Analyst assignment is needed.
- Test Specialist: only after a stable authorized candidate exists, rerun required full smoke on its exact SHA, including previously blocked gates.
- Platform Manager: obtain explicit same-SHA Tester and Platform Manager release sign-offs and verify all separately authorized PR/merge/tag/release gates before any release PR.
- Documentation Analyst: this wiki result is returned to Platform Manager; no further downstream work is awaited.

## Subsequent handoff and review evidence — 2026-12-05

- The earlier attribution assessment and handoff-matrix result remain dated history. Coordinator-supplied original-session transcript references (not command-center event IDs) now identify the original route: Lead directly assigned Developer Agent 1 (`e20da888-91e4-4202-a4c6-8aa732ef5106`); Agent 1's first acknowledgment was `be331b54-e73e-4374-a485-b1abfdc4a792`, ownership/edit intent was `3a411a33-c8b2-44e6-8caf-50ed9f24480c`, and implementation result was `96079d13-46b1-4c66-b8d3-35a62aa13edd`. This corrects “implementer unknown”: Agent 1 is identified. The actual direct Lead → Agent 1 route omitted the Senior intermediary required for Developer Agents 1–3; preserve that as a real historical gap.
- Separate later registered-developer child-exit checks have first acknowledgment `920fc2bf-5071-4f7c-ba1e-0080ffc301c7` and result `d7a2e4fb-cecc-4a1b-b128-137aeec409dd`. These are not the original implementation session or proof of its route. Lead had not observed that first acknowledgment; the original session log supplies it.
- Senior Developer was actually invoked for `issue-25-senior-retrospective-review-20261205`, acknowledged, and returned scoped technical **ACCEPT** for smoke implementation candidate `cec676daf4800066222a666bd8a1b2e7687b65f6` versus base `b490dcb0a7ec71b7f03a008bad1b15016b1aa066`; reviewed smoke blob `3e92738af8fb6565d89789e6518cf0e619587e12`. Actual Senior result event `618a6d28-a3ba-4139-815a-9f51b8ba1b7b` was read from command-center state. This is retrospective technical oversight, not proof the original assignment included Senior or policy/Tester acceptance. The Senior report retains listener-replacement, browser CA/hostname, and OS-egress limitations.
- Platform Manager later invoked Lead for `issue-25-senior-review-lead-assessment-20261205`, preserving the same parent requestId. The Senior result was first relayed to the coordinator; attempted delivery to existing Lead instances failed (`17e5605b-d212-45f9-a234-dc0af35447d6` explicitly says it was not dispatch or Lead receipt). A new supported Lead invocation followed through Platform Manager (`7d77894a-ea95-45e6-9319-6e3288fd66cb`); Lead prompt `cb60c23a-d4a2-4deb-a31e-3d5d80db20f6`, acknowledgment/working `30239edc-43f4-4291-b2dc-4f501316bc4e`, and scoped technical **ACCEPT** return `cc322a2d-0797-4925-9901-bb801db774ac` were verified. Lead's result says it personally read Senior event `618a6d28-a3ba-4139-815a-9f51b8ba1b7b`. Lead's evidence correction is `08afc57b-5b79-4328-a1c5-b9e92f26ccbb`; Platform Manager's receipt/relay reference is `33da3b55-bc24-4561-b5ee-6f7cfac47e5f`. This is a coordinator-mediated Senior → coordinator → new Lead invocation, not a direct Senior-to-Lead dispatch and not retroactive correction of the original implementation route.
- Both Senior and Lead verdicts are scoped technical reviews, not independent Tester verdicts or fleet-policy acceptance. The prior exact-SHA Test Specialist verdict remains **TESTING FAILED** for stale inventory. A fresh exact-SHA independent Test Specialist decision remains pending on whether the disclosed original gap plus actual retrospective oversight satisfies policy. User-reported Windows focused tests and isolated-fixture smoke remain separately attributed in [[#Current candidate evidence — 2026-12-05|candidate evidence]]; they are not Tester acceptance. Raw console was not available to this Documentation Analyst task.
- Current wiki changes are uncommitted at the existing HEAD; they have no new candidate SHA or exact-SHA acceptance. Feature PR/merge and release gates remain pending. See [[workflows/loops/issue-25-git-workflow-reconcile-20261205#Senior/Lead evidence reconciliation — 2026-12-05|run evidence]].

## User-approved one-time routing exception — 2026-12-05

The user explicitly approved a one-time historical exception for completed smoke-fix task `issue-25-smoke-impl-20261205`: the actual original route was direct Lead Developer → Developer Agent 1 → Lead Developer, with no original Senior Developer assignment. The missing Senior handoff remains a historical gap; the original path is not represented as compliant or as including Senior participation. Prior preliminary **NEEDS DECISION** remains dated history; this approval resolves only the exception-approval question.

The exception is limited to this completed task and is conditioned on the actual retrospective Senior and Lead technical reviews and an independent Test Specialist retest of the exact candidate SHA. Senior result event `618a6d28-a3ba-4139-815a-9f51b8ba1b7b` and coordinator-mediated Lead assessment event `cc322a2d-0797-4925-9901-bb801db774ac` were verified in live command-center events. The original Agent 1 acknowledgment `be331b54-e73e-4374-a485-b1abfdc4a792` and implementation result `96079d13-46b1-4c66-b8d3-35a62aa13edd` are coordinator-supplied original-session transcript IDs, not API event IDs. Earlier user-reported Windows focused tests (8/8) and isolated-fixture smoke PASS apply only to `cec676daf4800066222a666bd8a1b2e7687b65f6`; they were not Tester-executed and do not satisfy the independent retest.

The amended guidance is in `.github/instructions/agent-fleet.instructions.md` and `.github/skills/full-smoke-test/SKILL.md`. No future Senior routing, CI, branch protection, required reviews, independent testing, PR/merge authorization, or other acceptance gate is waived. The latest exact-SHA Tester finding remains **TESTING FAILED** for stale inventory; no fresh exact-candidate retest, CI result, branch-protection verification (prior query: HTTP 403), feature PR, merge, or release acceptance is established. Workspace HEAD `334b161a8c540929178550bf037366e1c1dea61a` is only the committed predecessor; these wiki and policy changes are uncommitted and not accepted. See [[workflows/loops/issue-25-git-workflow-reconcile-20261205#User-approved routing exception — 2026-12-05|run record]].
