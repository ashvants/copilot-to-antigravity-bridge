---
title: "Leadership accountability and verified handoffs"
type: issue-specification
status: "Issue #32 OPEN; CEO-relayed narrow exception recorded; fe36ee independent verdict BLOCKED; remaining exact-SHA gates pending"
github_issue: 32
source_paths:
  - "Brain/Requirements/leadership/STOIQ_Leadership_Accountability_Framework.md"
  - "Brain/Requirements/leadership/GitHub_Copilot_Agent_Implementation_Prompt.txt"
  - "Brain/Requirements/leadership/CAVEMAN COMMUNICATION PROTOCOL,txt"
  - ".github/instructions/agent-fleet.instructions.md"
  - ".github/agents/"
  - ".github/skills/caveman/SKILL.md"
  - ".github/skills/code-develop-loop/references/issue-specification.md"
  - ".github/skills/code-develop-loop/references/run-record.md"
  - "Brain/wiki/workflows/Fleet Coordination.md"
related:
  - "[[Workflows]]"
  - "[[workflows/loops/leadership-accountability-20261206|Leadership accountability run record — 2026-12-06]]"
  - "[[workflows/issues/issue-leadership-scheduler-telegram|Deferred scheduler and Telegram backlog specification]]"
created: 2026-12-06
updated: 2026-12-06
---

# Leadership accountability and verified handoffs

## CEO-relayed Issue #32 feature-path exception — 2026-12-06

- **Source and scope:** Development Manager, via the Lead Developer assignment, relayed the CEO's statement: “thats fine i accept the blockers please proceed with PR and merge asap”. Parent requestId `c5b257c8-82dd-423b-86a9-9d79c849a513`; documentation taskId `issue32-ceo-accepted-exception-docs`. This is a narrow accepted exception for Issue #32's feature path only, not a general policy amendment. The original CEO message and independent coordinator relay were not separately verified in the available recent command-center events.
- **Accepted known/unverified risks:** AC-08's free-text privacy policy gap remains unresolved; AC-09 actual invocation, handoff and workflow evidence remains unverified. Full fleet/workflow smoke is waived for this feature path only. AC-08 and AC-09 remain unchecked and not passed. This is **not safety approval**, **not evidence that free text is safe**, and **not proof that actual workflows or handoffs occurred**. No privacy policy or redaction behavior is approved or invented here.
- **Preserved gates:** All remaining acceptance criteria remain unchanged and require independent Test Specialist acceptance on the exact final feature SHA. The feature PR targets `develop`; CI, branch protection, required reviews and merge authorization remain mandatory, with no bypass. This exception is not production-release or deployment authority. The prior independent overall **BLOCKED** verdict for `fe36ee85192ef9cda77a62597371d41b0caead65` remains historical evidence, not a PASS for any later SHA.
- **Traceability:** Source `develop`; feature branch `issue-32-leadership-accountability`; local HEAD before these uncommitted edits `da55ddb3a46fa63a224ca8e4647d1914dc3dc770`, upstream `fe36ee85192ef9cda77a62597371d41b0caead65`. See [[workflows/loops/leadership-accountability-20261206|run record]] and [[Workflows]]. The earlier unqualified full-smoke and no-waiver text below is preserved as dated source evidence; this narrowly relayed exception is the only change to its Issue #32 feature-path application.

## Latest independent retest — pushed candidate `fe36ee85192ef9cda77a62597371d41b0caead65` (2026-12-06)

- **Assignment and provenance:** Parent requestId `c5b257c8-82dd-423b-86a9-9d79c849a513`; documentation taskId `leadership-doc32-final-test-evidence-fe36ee-20261206`; assigning coordinator Lead Developer; owner Documentation Analyst. Test Specialist return for task `leadership-candidate-full-smoke-retest-fe36ee-20261206` is retained in primary-checkout `agent-events.json`, message event `3c572dbf-43a2-482b-a2c0-844fc7173adf`; blocked terminal event `6fffbe98-cfcd-46ea-8c39-0785362fbe34`. Workspace `C:\Users\user\Documents\development\code-development-branches\issue-32-leadership-accountability`; source `develop`; feature branch `issue-32-leadership-accountability`; independent PR target `develop`.
- **Exact candidate and verdict:** Test Specialist used a clean detached worktree at `fe36ee85192ef9cda77a62597371d41b0caead65`; remote feature ref matched at final check. Independent verdict: **BLOCKED**. This SHA is the tested candidate before this documentation-only follow-up. The current wiki working-tree edits are not part of that test and do not have independent acceptance.
- **Independent technical results:** `npm test` PASS, 345/345 plus chained Playwright checks; `npm run test:server` PASS (server 35/35, TLS setup/API 52/52, CSP 4/4); `node --test agent-command-server.test.mjs handoff-accountability.test.mjs` PASS 39/39; `node --test handoff-accountability.test.mjs` PASS 18/18; `node tests/communication-flow.playwright.mjs` PASS; `Test-LoopReport.ps1` PASS 214 reporting contract checks, local fixture only/no live writes. Isolated `node tests/full-smoke-test.mjs` technical PASS: 14 identities/parent links; lifecycle, API, SSE, UI, performance, restart persistence and 8 configuration links. Test Specialist's returned event records 54-event restart persistence; the coordinator assignment synopsis records 53 events. Preserve this count discrepancy; it is unresolved.
- **Matrix and criteria:** Matrix groups 1–9 PASS technically, with live-service revision unconfirmed; groups 10–12 **BLOCKED** because supported agent invocation was unavailable, so actual communication edges, ordered workflow and routed fix/retest were not verified. AC-01 PASS; AC-02–05 PASS only for tested state-machine/software semantics, not actual role handoffs; AC-06 PASS for audience summaries; AC-07 PASS by reviewed exception policy; AC-08 **BLOCKED** pending an explicit free-text privacy policy; AC-09 **BLOCKED** pending supported invocation, same-task ownership/progress/return/Lead verification and full matrix.
- **Live probe and prior TLS history:** Strict-TLS read-only `/health` and `/` returned 200; `/api/state` showed 14 agents and expected parent links; `/events` returned 200 with an initial SSE snapshot. The live service revision is unconfirmed. Earlier `dd843` TLS test failures did not recur; Developer did not reproduce them; no code fix or root cause is claimed. No application defect was reproduced in this retest.
- **Remaining gates:** Lead Developer/coordinator must arrange actual supported invocation evidence for groups 10–12, then obtain a new exact-SHA retest. Platform Manager/authorized decision-maker must resolve AC-08 privacy boundaries and approved tests. No PR, merge or release was tested or authorized. Release publication gates remain untested: configured production `default_branch`, release candidate SHA, full release smoke, explicit Tester and Platform Manager sign-offs, configured-branch merge SHA, new tag/target SHA, release URL and notes. Existing links to the run record and [[Workflows]] MOC were checked; neither the MOC nor GitHub issue body was changed.

## Current branch checkpoint — DOC-32-001, 2026-12-06

- **Assignment and verified head:** Parent requestId `c5b257c8-82dd-423b-86a9-9d79c849a513`; taskId `leadership-doc32-001-current-sha-20261206`. At task start, workspace `C:\Users\user\Documents\development\code-development-branches\issue-32-leadership-accountability`, branch `issue-32-leadership-accountability`, local HEAD and upstream feature ref both resolved to `dd843251fa47cb75b84aebd284e626700198aeef`; worktree was clean. Source branch `develop`; feature branch `issue-32-leadership-accountability`; independent PR target `develop`.
- **Verdict boundary:** SHA `175107977cb0906f7bbdb1bc5afb8cdd349e7498` and its **BLOCKED** independent verdict belong to the historical checkpoint below, not the current head. No independent verdict or full-smoke PASS for `dd843251fa47cb75b84aebd284e626700198aeef` is supplied or claimed here. This task is limited to wiki traceability; no tests, code changes, staging, commit, or push.

## Historical exact-SHA smoke record — 2026-12-06 (`175107977cb0906f7bbdb1bc5afb8cdd349e7498`)

- **Historical issue and traceability:** [#32](https://github.com/ictnet-solutions/stoiq/issues/32) remains OPEN. Source branch `develop` at `977cdbf6d6aeca39bf147cf722614be5b790e3ba`; feature branch `issue-32-leadership-accountability`; independent PR target `develop`. Exact tested and pushed remote candidate SHA at that historical checkpoint: `175107977cb0906f7bbdb1bc5afb8cdd349e7498`. No PR, merge, deployment, or closure was established in that record. No GitHub issue edit was made in that task.
- **Attributed tests:** Lead Developer reports `npm test` exit 0, **345 passed / 0 failed**, and `node tests/full-smoke-test.mjs` exit 0, **26 technical checks passed / 0 failed**, with a clean worktree after tests. Test Specialist independently confirmed the exact SHA before and after isolated-clone testing: `npm test` **345/345**, technical smoke **26/26**, `node --test handoff-accountability.test.mjs` **12/12**, and `Test-LoopReport.ps1` **214 contract checks** (no live API writes). Smoke groups 1–9 passed; groups 10–12—actual agent communication, ordered workflow execution, and routed handoff/result/retest—were blocked. The isolated candidate runtime was `127.0.0.1:56486`; `https://localhost:4173` was reporting only, not candidate runtime. These are supplied results, not tests run by Documentation Analyst.
- **Independent verdict and criteria:** Overall **BLOCKED**. AC-01, AC-02, AC-03, AC-04, AC-05 and AC-07 are supported PASS for reviewed evidence. AC-06 is BLOCKED: audience-specific summaries were not verified. AC-08 is BLOCKED: tests exclude unknown structured password/API-key/email metadata, but not free-text redaction; broad privacy/redaction scope needs Platform Manager approval and approved tests. AC-09 is BLOCKED: complete ordered workflow, live candidate runtime, and current-SHA documentation return are not proven. The Workflows MOC link to both existing pages was checked, but that does not clear AC-09.
- **AC-02–04 correction:** The Test Specialist first classified AC-02–04 as blocked for missing execution evidence. Subsequent bounded reconciliation established PASS for actual supported Lead→Developer task `leadership-core-phase-fix-20261206` only, not candidate-server UI projection: acknowledgment `7c8e711e-2a82-4c95-9ab4-09d1f28c94a5`; start `7524b018-cdfd-44cc-8dd0-fc469ca637fe` / lifecycle `015d6c8f-1a48-4649-adb1-311d73af8a98`; progress `58abcde1-7162-4a8c-865a-6134b4d4053d`; return `1d2c9021-0e3c-45df-9e1d-8781caef95f0` / completion `5448e57d-adfc-4605-856a-1f008fcd9b35`; Lead verification `08e5db16-648e-4dbd-abcb-91ee6f75c977`; reported handoff test **12/12**, no changed files. Earlier blocked classifications remain history; the corrected current status is PASS for that task only.
- **Residual issues:** No application defect was reproduced. Test Specialist separately reported an unresolved documentation-conflict issue; its disposition remains unresolved and no marker edit was authorized here. Full ordered workflow and current-SHA docs return remain unproven.
- **Publication and release:** No Issue #32 PR, merge, deployment, or closure. Production `default_branch` resolution, release candidate SHA, full release smoke, explicit Tester and Platform Manager sign-offs before a release PR, configured-branch merge SHA, new tag/target SHA, release URL, and release notes are all untested/not established. A documentation commit creates a new head and invalidates this exact-SHA verdict; retest the new exact head.
- **Documentation provenance:** The current task owns only this specification and [[workflows/loops/leadership-accountability-20261206|the linked run record]]. The Workflows MOC was not edited. See the run record for source attribution, diagram evidence, reporting limits, and next owner.

## Historical delivery status — candidate plus documentation follow-up, 2026-12-06

The following is retained as the earlier 240d526 checkpoint; it is not the current tested candidate or verdict.

- **Issues and traceability:** [#32](https://github.com/ictnet-solutions/stoiq/issues/32) was OPEN/active; its native feature-branch link was verified and its GitHub body recorded the candidate. Source branch and independent PR target were `develop`; feature branch was `issue-32-leadership-accountability`. [#33](https://github.com/ictnet-solutions/stoiq/issues/33) remained OPEN/deferred and unimplemented. No project-board change was made.
- **Pushed code candidate:** Feature branch ref was reported at `240d526e90e24effcdc43836c0722487b08f8571`. Source `origin/develop` `977cdbf6d6aeca39bf147cf722614be5b790e3ba` was integrated through merge `1ff284bd6b4e4879aa6d4e47ed37fddfb32f200b`, preserving #34. The documentation-only follow-up then required a new head if committed.
- **Validation reported on that SHA:** `npm test` rerun exited 0 with all logged suites PASS after an earlier 34/35 retry-queue failure and deterministic test-only correction; the failure root cause was not fully proven. `node tests/full-smoke-test.mjs` returned technical isolated PASS, 26 passed / 0 failed. It did not establish actual inter-agent invocations, change-specific importer workflows, or live-server acceptance.
- **Additional Lead-reported checks on that SHA:** `node --test agent-command-server.test.mjs handoff-accountability.test.mjs` 33/33; `Test-LoopReport.ps1` 214 contract checks PASS using local fixture HTTPS with no live API writes; `node tests/communication-flow.playwright.mjs` exit 0 with isolated fixture stopped/deleted and actual API-backed phases/UI. These were not an independent Test Specialist verdict.
- **Documentation and independent verdict at that checkpoint:** DOC-32-01 conflict resolution was included in that candidate. Its scoped task changed only `Brain/wiki/index/Workflows.md` and `Brain/wiki/agents/Documentation Analyst.md`; no marker lines remained and `git diff --check` passed. Test Specialist **TESTING FAILED: 8 PASS / 1 FAIL / 3 BLOCKED** applied only to `db9a9cfa89b308c45418dd8b3dec0378496a544c`. At that prior checkpoint no independent verdict existed for `240d526e90e24effcdc43836c0722487b08f8571`.
- **Open gates then:** No PR or CI result. Branch protection was UNVERIFIED after GitHub returned HTTP 403 for protection/rules queries. No merge, issue closure, cleanup or deployment. Production default branch/release candidate, release smoke, Tester and Platform Manager release sign-offs, production merge SHA, tag/target, release URL and notes were not established.
- **Workspace incident:** Earlier task `leadership-delivery-record-update` reported edits to these issue/run records in the primary `develop` checkout contrary to assignment. Lead preserved primary dirty state and reported the incident to Development Manager; no restoration or cleanup. Attribution of other primary modified paths remained uncertain.
- **Evidence limits:** The supplied reports and linked run record were the provenance for these prior results. See [[workflows/loops/leadership-accountability-20261206|run record]] for attribution and later exact-SHA evidence.

## Historical delivery status — local correction, 2026-12-06 (pre-push)


## Historical delivery checkpoint — independent retest, 2026-12-06

- **Issues and candidate:** #32 remains **OPEN**; #33 remains **OPEN / deferred**. Source `develop`; feature branch `issue-32-leadership-accountability`; independent PR target `develop`. Test Specialist's exact candidate `db9a9cfa89b308c45418dd8b3dec0378496a544c` returned **TESTING FAILED: 8 PASS / 1 FAIL / 3 BLOCKED**. Local and remote candidate SHAs matched before and after the test; the feature worktree was clean during testing.
- **Technical results:** `npm test` PASS, exit 0; `node tests/full-smoke-test.mjs` exit 0 for technical checks only; handoff unit tests 11/11; reporting helper 185 checks; loops 26/26; server/API 21/21; browser exit 0; packaged runtime PASS. These do not establish an independent overall PASS.
- **DOC-32-01 P2:** Conflict markers in `Brain/wiki/index/Workflows.md` and `Brain/wiki/agents/Documentation Analyst.md` predate #32. Documentation Analyst page markers exist at `7cb23c35`; MOC markers are on `develop` baseline `977cdbf6d6aeca39bf147cf722614be5b790e3ba`. #32 added nearby MOC links without changing marker text. Preserve markers; Platform Manager decision is required before reconciliation.
- **Blocked coverage:** Actual supported handoff/ordered workflow and post-result documentation/fix retest coordination are BLOCKED. Lead Developer's manual `functions.task` probe to Developer Agent 1 returned matching request/task IDs and accepted/started/returned tool outputs, but candidate runtime `/api/state` did not confirm these message-phase events. The probe does not clear the blocker. Privacy tests cover unknown-field exclusion only; arbitrary free-text redaction is unverified.
- **Next:** Development Manager routes marker disposition to Platform Manager and coordinates supported execution and fix evidence; Test Specialist independently retests the resulting exact SHA. No PR, merge, closure, deployment or independent PASS. See [[workflows/loops/leadership-accountability-20261206|run record]] for event IDs and release gates.

## Historical delivery checkpoint — before independent retest, 2026-12-06

The following is retained as a pre-retest snapshot, not the current verdict.

- **Issue states:** [#32](https://github.com/ictnet-solutions/stoiq/issues/32) remains **OPEN**. [#33](https://github.com/ictnet-solutions/stoiq/issues/33) remains **OPEN** and deferred; no #33 implementation is in this delivery.
- **Branch and candidate:** Source branch `develop`; feature branch `issue-32-leadership-accountability` remains natively linked to #32; independent PR target `develop`. Smoke fixes are committed and pushed in `e9270caeb479073a08d45b311ebc14a52c662f2f`. The prior pushed candidate `9258b4a961c0db1ca9c060f8c9500c930647a8c9` failed independent full smoke: **8 PASS / 0 FAIL / 4 BLOCKED**.
- **Reported smoke defects:** The failed `9258b4a961c0db1ca9c060f8c9500c930647a8c9` smoke recorded a P1 release-package dependency omission, P2 independent-loop fixture dependency omission, and P2 fixed-port collision. The full result and evidence limits are recorded in [[workflows/loops/leadership-accountability-20261206|the linked run record]].
- **Current validation:** Lead Developer reports local `npm test` and targeted checks passed on the fixed source tree before commit. These are not an independent smoke verdict. Independent exact-SHA smoke remains pending on the final pushed branch head, which will include this page's doc-only follow-up; no exact-SHA PASS is established for that head.
- **Outstanding delivery evidence:** No PR, CI result, branch-protection evidence, merge, issue closure or deployment is established. Do not treat the failed candidate or Lead-reported local checks as clearing the independent smoke gate.

## Historical checkpoint — documentation/validation checkpoint, 2026-12-06 18:18 +11:00 (precommit snapshot)

This section preserves the earlier precommit snapshot as dated history. It is not the current delivery state; use the status above for current evidence.

- CEO authorized the constrained #32 implementation; [#32](https://github.com/ictnet-solutions/stoiq/issues/32) is OPEN. [#33](https://github.com/ictnet-solutions/stoiq/issues/33) remains OPEN and deferred; no #33 branch or code, and no #34 ownership-manifest changes in this delivery.
- Verified workspace `C:\Users\user\Documents\development\code-development-branches\issue-32-leadership-accountability`, branch `issue-32-leadership-accountability`, HEAD/branch point `3c08ac809ea5c86f1253130814064c95976ddaa0`; source `develop`, independent PR target `develop`. `gh issue develop 32 --list --repo ictnet-solutions/stoiq` returned the native-linked branch. At this timestamped documentation/validation checkpoint, implementation files were dirty/uncommitted and HEAD was only the branch point, not a tested implementation SHA. Any later commit or candidate status must be read from live local/remote refs and the independent Test Specialist result.
- A structured handoff uses the same `requestId` and `taskId`, with explicit **message-only** phases `assigned`, `accepted`, `started`, `progress`, `blocked`, `returned`, `verified`. Current ownership transfers only after acceptance; a return after progress completes the handoff, while assigning-leader verification completes the work. Free text, status, retry, silence and elapsed time do not infer acceptance, progress or completion.
- The handoff projection now carries structured Caveman `progress` (integer `0..100` or explicit `null`) and `risk` (`none|low|medium|high|critical|unreported`). Omitted fields preserve their prior value, including explicitly unreported state; explicit `progress: null` or `risk: unreported` clears the prior value. The next action remains derived and is never inferred from free text.
- Scope remains registered roles, event/invocation-based follow-up while the leader is active, Caveman operational trace, readable user/executive summaries, and executive-by-exception. No timer, autonomous polling/dispatch, live Telegram, new identity or agent customization is included.
- At this checkpoint, Lead Developer reported serial changed-surface checks passing on dirty worktree files; this is not a committed candidate or independent smoke verdict. The final bounded checks include the structured progress/risk projection and are recorded in [[workflows/loops/leadership-accountability-20261206|the run record]]. Independent Test Specialist exact-SHA full fleet/workflow smoke, final technical review, PR, CI, branch protection, review approval, merge, issue closure and deployment remain pending.
- The GitHub issue bodies were updated and reread by Lead Developer, per assignment; this task independently reread both issue bodies and native linkage. No project-board operation was reported or performed. Historical planning and body-conflict statements below describe the earlier documentation task, not the current branch.
## Historical status snapshot — 2026-12-06 (origin/develop documentation update)

- Issue #32 remains **OPEN** with approved implementation active. #33 remains **OPEN / deferred**, with no #33 implementation and no project-board update. Lead Developer reports both GitHub issue bodies were updated and reread: #32 states active OPEN implementation and records the earlier exact-SHA failure; #33 states OPEN/deferred and no #33 work. This is attributed Lead evidence, not a Documentation Analyst GitHub write.
- The earlier Test Specialist verdict remains **TESTING FAILED: 8 PASS / 1 FAIL / 3 BLOCKED** for `db9a9cfa89b308c45418dd8b3dec0378496a544c` only. It is not acceptance for the later uncommitted work. No independent PASS or final-candidate acceptance is established.
- **DOC-32-01 P2:** the separate Documentation Analyst assignment `leadership-doc32-conflict-resolution` resolved the inherited conflict markers in `Brain/wiki/index/Workflows.md` and `Brain/wiki/agents/Documentation Analyst.md`. Lead relayed both marker scans at 0 and `git diff --check` exit 0; those two files are uncommitted. This resolves the marker defect only; it is not runtime, test, or Tester acceptance.
- **Branch traceability:** top-level source is `develop`; latest fetched `origin/develop` was `977cdbf6d6aeca39bf147cf722614be5b790e3ba`. Feature branch `issue-32-leadership-accountability` is linked to #32; its independent PR target is `develop`. In the dedicated workspace `C:\Users\user\Documents\development\code-development-branches\issue-32-leadership-accountability`, HEAD is `1ff284bd6b4e4879aa6d4e47ed37fddfb32f200b` before current uncommitted team edits. Lead reports commit `f42a190842d1cb5168740141442a0c93edb2386e` contains only the previously dirty #32 issue specification and run record; merge commit `1ff284...` integrates `origin/develop` `977cdbf...` and preserves #34. No final tested candidate SHA exists yet.
- Lead reports current uncommitted feature-workspace edits in `.github/skills/code-develop-loop/scripts/Send-LoopReport.ps1`, `.github/skills/code-develop-loop/scripts/Test-LoopReport.ps1`, `agent-command-server.mjs`, `agent-command-server.test.mjs`, `handoff-accountability.test.mjs`, `Brain/wiki/index/Workflows.md`, and `Brain/wiki/agents/Documentation Analyst.md`. Do not treat these as committed, pushed, or independently accepted.
- **Attributed validation:** Lead reran the reporting-helper contract suite: `PASS: 214 reporting contract checks; local fixture HTTPS only, no live API writes.` Senior Developer reports model suite 12/12, server suite 25/25 after a serial rerun (a prior overlap had fixed-port contention), and a passing UI Playwright check; Agent 3's UI slice was a no-change pass. Lead independently ran `node --test agent-command-server.test.mjs handoff-accountability.test.mjs` (33 passed, 0 failed) and `node tests/communication-flow.playwright.mjs` (exit 0; isolated fixture closed cleanly). The Playwright output supports API-backed assigned/accepted/started/progress/returned/verified; message-only, `working`, and `completed` remain specifically negative/unverified as handoff evidence. These targeted results are not the full smoke or independent acceptance.
- **Outstanding:** no code commit/push, full `npm test`, final full-smoke, independent exact-SHA PASS, PR, CI, branch-protection/review evidence, merge into `develop`, issue closure, or deployment is established. Agent 1's original API assignment returned no matching acknowledgment/result; Senior reassigned that slice to Agent 3. Preserve that reporting gap. AC-01–AC-09 remain unchanged.
- **Next:** Lead Developer owns integration, remaining checks, and exact final-SHA readiness; Test Specialist owns independent full smoke and exact-SHA verdict after the candidate stabilizes. Required review/CI/merge gates remain open. User authorizes eventual feature merge and cleanup only after all gates; no deployment is authorized. Details and attributed evidence: [[workflows/loops/leadership-accountability-20261206|run record]].

## Title, type and labels

- **Title:** Leadership accountability and verified handoffs for registered roles
- **Type:** Feature / enhancement; documentation is required.
- **GitHub issue:** [#32 — Leadership accountability and verified handoffs for registered roles](https://github.com/ictnet-solutions/stoiq/issues/32); state **OPEN**.
- **Existing GitHub labels (verified):** `documentation`, `enhancement`, `feature`.
- **Request / run / research / approval:** `c5b257c8-82dd-423b-86a9-9d79c849a513`; `leadership-accountability-20261206`; Research Analyst revision 1; Platform Manager final `APPROVED` constrained scope, relayed in assignment event `c397836a-c8e9-4f29-b82d-891ad9602f06` and decision event `d306f6b7-5c87-46f5-b529-8b623fa05a47`.
- **Task IDs / owners:** `leadership-framework-documentation-specs` — Documentation Analyst; research `leadership-framework-research` — Research Analyst; `leadership-framework-resume` — Platform Manager.
- **Coordinator:** Platform Manager. **Next technical owner:** Lead Developer, routed by Development Manager.
- **Historical note — original specification-preparation task:** Issue #32 already existed. That earlier task only verified it and updated local documentation; it did not create the issue or edit its GitHub body. Lead Developer's later issue-body update and reread are recorded in the implementation status above. This current documentation task makes no GitHub edits.

## Historical GitHub verification and duplicate search — earlier task, 2026-12-06

Read-only verification ran on 2026-12-06:

```powershell
gh auth status
gh issue view 32 --repo ictnet-solutions/stoiq --json number,title,url,state,labels,body
gh issue view 33 --repo ictnet-solutions/stoiq --json number,title,url,state,labels,body
```

The authenticated issue view returned #32 **OPEN**, title and URL above, labels `documentation`, `enhancement`, `feature`. It returned #33 **OPEN**, title **Define and gate autonomous leadership scheduling, timed dispatch, and live Telegram CEO delivery**, URL `https://github.com/ictnet-solutions/stoiq/issues/33`, with the same three labels.

At this earlier verification time, each GitHub body exactly matched the corresponding local Markdown content after removing YAML frontmatter and normalizing CRLF to LF. The retrieved #32 body then contained original embedded `github_issue: pending` / unpublished and branch-pending statements. Preserve that dated observation as historical evidence; Lead Developer later reports both issue bodies were updated and reread, as noted in Current status.

Native open/closed issue searches (limit 100) ran exactly as follows:

| Command search | Open results | Closed results |
| --- | --- | --- |
| `gh issue list --repo ictnet-solutions/stoiq --state open --search "leadership accountability" --limit 100 --json number,title,state,url,labels` | #32 and #33; no other results | — |
| `gh issue list --repo ictnet-solutions/stoiq --state closed --search "leadership accountability" --limit 100 --json number,title,state,url,labels` | — | 0 issues |
| `gh issue list --repo ictnet-solutions/stoiq --state open --search "leadership handoff" --limit 100 --json number,title,state,url,labels` | #32 and #33; no other results | — |
| `gh issue list --repo ictnet-solutions/stoiq --state closed --search "leadership handoff" --limit 100 --json number,title,state,url,labels` | — | 0 issues |

These are GitHub native issue-search results, not local wiki search. The matching open issues are the two known leadership issues; no additional matching issue was returned.

Cross-check for the deferred issue used `gh issue list --repo ictnet-solutions/stoiq --state open --search "scheduler Telegram leadership" --limit 100 --json number,title,state,url,labels` (open: #33 then #32; no other results) and the same command with `--state closed` (0 issues).

## Summary and background

Define testable assignment accountability and verified handoff behavior for currently registered agent roles, using existing event and invocation capabilities. A leader retains accountability until a successor has acknowledged and accepted ownership, started, and returned verifiable progress; completion requires evidence and responsible-leader verification. A message, silence, or lifecycle status alone does not prove work or handoff completion.

This specification covers event-based follow-up while a leader is actively working, concise Caveman operational status, readable Ponytail executive/user summaries when warranted, and CEO executive-by-exception policy. It does **not** promise autonomous background monitoring, timed follow-up, scheduled dispatch, new runtime roles, or live Telegram delivery. Those capabilities are a separate deferred backlog item.

The approved set is constrained to the currently registered IDs: `ceo`, `platform-manager`, `development-manager`, `lead-developer`, `senior-developer`, `developer`, `developer-agent-1`, `developer-agent-2`, `developer-agent-3`, `test-specialist`, `secretary`, `research-analyst`, `documentation-analyst`, and `content-to-agent-importer`. Confirm this inventory against role definitions before implementation. Do not extend broad role classes in the supplied user-owned framework into new identities without separate approval. The larger original requirements remain preserved as source material; this specification is a dated constrained phase, not an amendment declaring those sources superseded.

## Executive-by-exception policy checklist

Source: [CEO Communication Policy](../../../Requirements/leadership/STOIQ_Leadership_Accountability_Framework.md#ceo-communication-policy). This is policy documentation, not send authorization or evidence of delivery.

- **Deny routine CEO escalation:** routine development issues; standard testing failures; internal discussions; minor blockers; team coordination issues; normal delivery activities.
- **Eligible for consideration only through authorized human routing:** critical delivery failures; production outages; security incidents; compliance breaches; strategic decisions; budget approvals; major customer impacts; cross-department conflicts requiring executive action; repeated leadership failures.
- Eligibility alone never authorizes a send. No live Telegram, credential, recipient, new route or autonomous action is authorized by this checklist. If authority or an existing authorized route is missing, hold and escalate to the responsible leader.
### Registered-role audit — 2026-12-06

Documentation Analyst performed a read-only comparison of all 14 `.github/agents/*.agent.md` definitions with `.github/instructions/agent-fleet.instructions.md`, the role map in [[Fleet Coordination]], and this issue's approved 14-ID boundary. The 14-file inventory, frontmatter invocation/display names, canonical event IDs, responsibility summaries, and stated reporting/return routes were reconciled. The current Fleet Coordination role table is complete: 14 of 14 roles are represented, with no out-of-scope identity added. The per-role evidence and reporting-route nuances are recorded in [[workflows/loops/leadership-accountability-20261206|the run record]].

This confirms the documentation inventory and map only. It does not assert runtime registration, an invoked handoff, implementation completion, or Test Specialist acceptance. AC-01 remains an issue acceptance criterion; implementation and independent validation are still required.

## Acceptance criteria

- [ ] **AC-01 — Role boundary:** A reviewed role map names every currently registered agent identity and its accountable assignment/handoff responsibilities. No unregistered leadership role or runtime identity is added.
- [ ] **AC-02 — Ownership continuity:** For each tested assignment/handoff path, the record identifies one current owner and the assigning leader. Accountability transfers only after the recipient's same-request/task acknowledgment and accepted ownership are recorded; until then the assigner remains accountable.
- [ ] **AC-03 — Verifiable start and progress:** Tests prove that a message, “no reply,” elapsed time, `working` status, or retry event alone is insufficient evidence of accepted work or progress. A valid handoff includes acknowledgment, acceptance, start, and a progress artifact/result linked to the same request and task.
- [ ] **AC-04 — Completion verification:** A task cannot be represented as complete without a returned result/evidence and verification by its responsible leader. Failed, blocked, unacknowledged, and incomplete handoffs remain distinct states with an explicit next owner/action.
- [ ] **AC-05 — Bounded follow-up:** Follow-up is driven only by existing supported events/invocations while an accountable leader is active. Tests and documentation assert no autonomous timer, background polling, or scheduled dispatch is introduced or implied.
- [ ] **AC-06 — Communication audiences:** Operational status uses concise Caveman fields sufficient to retain state, owner, task, progress, risk, and next action. When user/executive detail is warranted, the summary retains the underlying facts and does not imply stronger evidence than the operational record.
- [ ] **AC-07 — Executive exception:** Documented rules suppress routine operational CEO updates and define which exceptional classes require human/authorized routing. No live Telegram send, recipient, credentials, or external notification setup is implemented in this issue.
- [ ] **AC-08 — Regression, privacy and traceability:** Automated coverage exercises positive and negative handoff/state cases; tests confirm request/task traceability and that secrets or personal data are not added to events/messages. Existing routing, invocation, lifecycle and retry behavior remains compatible.
- [ ] **AC-09 — Documentation and validation:** Role map, handoff states, evidence requirements, limits, and operator guidance are updated and linked. Lead Developer records all repository-mandated checks before implementation; Test Specialist runs the full smoke matrix required for fleet/workflow changes and returns an independent verdict for the exact final commit SHA. No user-source smoke waiver substitutes for repository policy.

## Technical approach

- Use the existing registered fleet role definitions and event/lifecycle/invocation paths; do not infer execution from message delivery.
- Define ownership, acknowledgment, start, progress, blocked/return, and verified-completion states with same-requestId/taskId traceability.
- Implement only supported event-based follow-up; keep timers, background jobs, autonomous owner invocation and Telegram delivery out of this scope.
- Keep operational messages concise; provide readable summaries only for user/executive reporting or risk review. CEO notifications remain exception-only and must use an existing authorized route, not a new live integration.
- Candidate implementation/evidence paths for Lead Developer review: `agent-command-server.mjs`, `agent-command-server.test.mjs`, `command-center-state.mjs`, `command-center-state.test.mjs`, `.github/instructions/agent-fleet.instructions.md`, relevant `.github/agents/*.agent.md`, `.github/skills/caveman/SKILL.md`, and linked fleet/workflow documentation. These are expected review paths, not authorization to modify every path.
- No dependency or migration is approved. Any requirement for a new scheduler, persistence model, role, credential, service or notification integration moves to a separately approved scope.

## Dependencies and test plan

| Criterion | Checks | Command / steps | Expected evidence |
| --- | --- | --- | --- |
| AC-01, AC-02, AC-04 | Role-map review; unit tests for owner retention and accepted handoff transitions, including missing/mismatched IDs | Add/extend tests in the relevant command-center/state test files; Lead Developer records exact targeted command before execution | Test output tied to final SHA; no false owner transfer |
| AC-03, AC-05 | Positive/negative lifecycle tests: message-only, silence, retry, stale state, acknowledgment, start, progress, completion; verify no timer/dispatch | Deterministic test fixtures using existing APIs; no live service dispatch | Expected state/action matrix, including no premature/duplicate completion |
| AC-06, AC-07 | Communication-format and audience-policy tests/review; routine CEO case suppressed; eligible exception policy documented | Existing test harness if supported; otherwise reviewed policy checklist with cases and owner | Sanitized results; no live Telegram assertion |
| AC-08 | Privacy, routing and regression tests | Targeted tests plus applicable repository suite | Exact commands, exit status, defects/fixes, and tested SHA |
| AC-09 | Configuration/policy/hierarchy/communication/documentation validation and independent acceptance | Run `node --test agent-command-server.test.mjs command-center-state.test.mjs`, `npm test`, and the Test Specialist full smoke matrix required for agent-fleet/workflow changes; add repository-mandated lint/build checks identified by Lead Developer | Full command/result log, full smoke matrix, and independent PASS/FAIL/BLOCKED at the same SHA |

**Historical note — original specification preparation:** neither the targeted Node command nor `npm test` was run during preparation of this specification. Later local evidence, as reported by Lead Developer, is that targeted tests passed and full `npm test` exited 0 on the dirty/uncommitted fixes; see [[workflows/loops/leadership-accountability-20261206|the linked run record]]. This does not replace the pending independent full smoke on a new pushed SHA. Platform Manager instructions require auditing all registered agent files and relevant skills/instructions/prompts/wiki and require the Test Specialist full smoke matrix for agent-fleet, hierarchy, prompt, skill, instruction, or workflow changes. The implementation team must record any additional required smoke/check commands and results. Test Specialist and Platform Manager retain separate approval responsibilities. A changed candidate SHA invalidates earlier exact-SHA acceptance.

## Historical branch, PR and authority plan — earlier task, 2026-12-06

- **Repository:** `ictnet-solutions/stoiq`.
- **Source branch:** top-level `develop`; latest fetched source SHA at synchronization was `977cdbf6d6aeca39bf147cf722614be5b790e3ba`.
- **Actual feature branch:** `issue-32-leadership-accountability`; dedicated workspace `C:\Users\user\Documents\development\code-development-branches\issue-32-leadership-accountability`. Lead verified native GitHub branch linkage for #32. Current branch HEAD before uncommitted team edits: `1ff284bd6b4e4879aa6d4e47ed37fddfb32f200b`; this is not the final tested candidate SHA.
- **Independent feature PR target:** `develop`, separate from source and feature branches. No PR URL is established.
- **Issue URL:** https://github.com/ictnet-solutions/stoiq/issues/32. Actual branch linkage is verified; final tested SHA and PR remain pending.
- **Reviews:** independent Test Specialist exact-SHA verdict; required CI/reviews and Lead Developer technical review. Platform Manager owns scope/readiness decisions.
- **Publication / merge / closure / cleanup:** the user authorizes eventual feature merge and exact cleanup only after every required gate passes. No PR, merge, issue closure, or cleanup has occurred. A project-board update is not claimed or implied. No deployment is authorized.
- **Release:** not in scope. No production branch, release candidate, release smoke, release sign-off, merge SHA, tag, or release publication is claimed.

## Risks, rollback and documentation

- **Risks:** false completion from message/status-only evidence; ownership loss on handoff; noisy follow-up; over-notification; privacy leakage; unauthorized CEO escalation; conflict between broad user source requests and available runtime. Mitigate with explicit state evidence, one accountable owner, event-based-only behavior, audience rules, redaction, tests, and an auditable return path.
- **Dependencies/blockers:** actual current registered-role inventory; Lead Developer's technical design and exact validation commands; existing invocation/event semantics; independent Tester and required repository/Platform Manager gates. Runtime scheduling, Telegram configuration and credentials are explicitly deferred.
- **Rollback:** revert only the approved feature changes on the feature branch after preserving evidence; restore existing manual coordinator follow-up and existing routing behavior. Do not delete ownership/event history or alter user-owned requirement files. Cleanup remains separately authorized.
- **Documentation:** update role/handoff policy and affected workflow/agent instructions with exact capabilities and limitations; link test evidence and the approved scope decision. Keep source files separate and unchanged.

## References and follow-up

- Research Analyst revision 1, event `5a4ec13a-f2a8-414d-a15d-361e1da0c0f0`; constrained final scope in Platform Manager assignment/decision events `c397836a-c8e9-4f29-b82d-891ad9602f06` and `d306f6b7-5c87-46f5-b529-8b623fa05a47`.
- Current capabilities, GitHub verification, search results and conflicts are summarized with paths in [[workflows/loops/leadership-accountability-20261206|the run record]].
- At the original specification handoff, the next owner was Development Manager to route the specification; current implementation and native linkage evidence are recorded above, with exact-SHA testing and publication/merge gates separate.
- At the subsequent documentation return, the next owners were Lead Developer for integration and outstanding validation, then Test Specialist for independent full smoke at the exact final candidate SHA. Documentation Analyst did not claim code edits, GitHub body edits, or native branch linkage. Merge and cleanup remain conditional on all gates; no deployment.

## Current iteration status — 2026-12-06

- **Current checkpoint:** Issue #32 remains OPEN. On `issue-32-leadership-accountability`, HEAD before this wiki-only update was `811114764d88865251e538eee9dce2fdb1487add`, based on merge parent `14461c6070138745220751724dbb09d68ecd668e` and latest `origin/develop` parent `88f02d405a683275d748f7c913250250c99144db`. Six Issue #32 implementation files are uncommitted; there is no final feature commit SHA. Source is top-level `develop`; independent PR target is `develop`.
- **Reported implementation and checks:** AC-06 now includes audience summary derivation, `/api/state` `handoffSummaries`, UI presentation, and a concise accessible phase-change live region. Senior findings on malformed projection validation and whole-feed live-region re-announcement were reportedly fixed and scoped re-reviews closed. Assignment-reported checks: Developer handoff unit `18/18`; focused server/handoff `39/39`; communication-flow Playwright PASS; Lead independently reran `39/39` and Playwright PASS; full `npm test` exited 0 after merge `88f02` (10 Node suites, `345/345`, plus chained Playwright checks); isolated `node tests/full-smoke-test.mjs` PASS with explicit residual exclusions; `Test-LoopReport.ps1` passed 214 local-fixture contract checks with no live API writes. See [[workflows/loops/leadership-accountability-20261206|current run record]] for attribution and limits. These were run on the current working tree before final commit/push; this analyst did not rerun them.
- **Acceptance remains incomplete:** The isolated smoke result is not the mandated full fleet/workflow matrix. No independent Test Specialist verdict exists for the exact final pushed SHA. Full smoke remains required and is not waived; implementation criteria are not marked fully accepted.
- **Handoff and privacy gaps:** Agent 3 task `leadership-remaining-ac09-smoke-contract` has no child receipt; retain its outcome only as Senior-attributed/unverified, not confirmed invocation/acknowledgment. Agent 2's synthetic runtime run on old SHA `ffda3033b4eb0350d802ab37bee58461d7dc47bd` is not actual agent-invocation evidence and predates this candidate. AC-08 is blocked for policy decision: sensitive-data classes; reject/redact/suppress behavior; detection/false-positive handling; raw text persistence/streaming; and testable acceptance. Do not invent policy or implement redaction before an explicit decision.
- **Repository status:** Assignment reports remote feature ref still at `ffda3033b4eb0350d802ab37bee58461d7dc47`; final feature commit/push, PR, merge, issue closure and deployment remain undone. #33 remains OPEN/deferred; no project-board update is claimed.
- **Documentation task boundary:** The current bounded update changes only this issue specification and [[workflows/loops/leadership-accountability-20261206|the linked run record]]. Existing [[Workflows]] MOC links were verified; MOC and source requirements were not changed. No implementation, testing, issue-body edit, stage, commit, or push was performed by Documentation Analyst.
