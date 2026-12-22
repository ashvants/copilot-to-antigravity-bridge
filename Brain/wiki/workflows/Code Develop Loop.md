---
title: "Code Develop Loop"
type: workflow
source_paths:
  - ".github/skills/code-develop-loop/SKILL.md"
  - ".github/skills/code-develop-loop/references/run-record.md"
  - ".github/skills/code-develop-loop/references/issue-specification.md"
  - ".github/prompts/code-develop-loop.prompt.md"
  - ".github/prompts/develop.prompt.md"
  - ".github/prompts/full-smoke-test.prompt.md"
  - ".github/instructions/agent-fleet.instructions.md"
  - ".github/instructions/company-profile.instructions.md"
  - ".github/agents/"
  - "GIT_STRATEGY.md"
  - ".github/instructions/branch-release-policy.instructions.md"
  - "Brain/Product Development/loop.md"
  - "code develop loop.drawio"
  - "README.md"
  - "agent-events.json"
related:
  - "[[Workflows]]"
  - "[[Agent Fleet]]"
  - "[[Documentation Analyst]]"
  - "[[workflows/loops/code-develop-loop-20261017|Code Develop Loop - 2026-10-17]]"
  - "[[workflows/issues/code-develop-loop-repair-20261018|Code Develop Loop repair specification]]"
  - "[[workflows/loops/code-develop-loop-repair-20261018|Code Develop Loop repair run - 2026-10-18]]"
  - "[[Branch and Release Policy Decision - 2026-10-19]]"
status: active
created: 2026-10-17
updated: 2026-10-19
---

# Code Develop Loop

## Purpose and use

An approval-gated, auditable research-to-issue-to-code-to-test-to-PR workflow using existing agents. Start or resume with `.github/prompts/code-develop-loop.prompt.md`; Platform Manager coordinates. Workflow creation or amendment is design-only: it does not run feature stages or authorize external actions. Instructions guide agents; they are not a scheduler or deterministic enforcement.

## Roles and routing

| Stage owner | Responsibility |
| --- | --- |
| Platform Manager | Intake, operational research decisions, coordination and gates |
| Research Analyst | Read-only evidence, alternatives and limitations; report to Platform Manager |
| Documentation Analyst | Approved issue specification and run record under `Brain/wiki/workflows/`; preserve sources |
| Developer | Approved implementation and authorized Git/GitHub operations |
| Test Specialist | Independent acceptance on the exact stable SHA under test; report whether evidence covers local-only, pushed, PR, or full workflow scope |

CEO retains business/customization authority; Secretary may route but is not a second loop coordinator. A message is not a dispatch or acknowledgment. Require actual same-`requestId` handoff, acknowledgment and returned evidence. If invocation or tools are missing, record `BLOCKED`; do not impersonate activity.

## Stage order and gates

1. Platform Manager records intake, scope, risk, branches, authorization and user-owned dirty work.
2. Research Analyst returns evidence and alternatives to Platform Manager.
3. Platform Manager records `APPROVED`, `APPROVED WITH CHANGES`, `DECLINED` or `NEEDS MORE RESEARCH`; incorporate amendments and obtain final approval before issue, branch or implementation.
4. Documentation Analyst records the approved specification in `Brain/wiki/workflows/issues/<issue-slug>.md` from the [issue specification template](../../../.github/skills/code-develop-loop/references/issue-specification.md), and one run record in `Brain/wiki/workflows/loops/<run-slug>.md` from the [run record template](../../../.github/skills/code-develop-loop/references/run-record.md). Link both from the workflow MOC.
5. Developer verifies `gh`, authentication, repository and labels; searches open and closed issues before any authorized issue creation or reuse. Missing `gh` or auth is `BLOCKED`; no API/browser fallback without a new authorized decision.
6. Developer confirms and records `sourceBranch`, `featureBranch` and `prTargetBranch` separately. Top-level issues use `develop`; child issues use the latest parent feature branch as source and target. Verify the native issue Development link with `gh issue develop <issue> --list --repo <owner/repo>`. Follow the release gates in [[Branch and Release Policy Decision - 2026-10-19]].
7. Developer implements only approved paths and scope.
8. Developer runs actual applicable repository checks and updates required docs.
9. With explicit authorization, Developer selectively stages reviewed files, inspects the staged diff, commits/pushes and records the exact SHA. Never blanket-stage a dirty tree.
10. Test Specialist independently tests the exact stable SHA under review and returns `TESTING PASSED`, `TESTING FAILED` or `BLOCKED`. A local-only SHA may support only explicitly scoped local acceptance; it is not pushed-SHA, PR, merge or full-workflow acceptance. Any new commit invalidates prior acceptance; retest defects and the new SHA.
11. Developer opens a PR only after current-SHA pass, completed docs and explicit publication authority. Record actual CI and reviews; do not create early/draft PRs to bypass gates.
12. Merge, issue closure and branch cleanup each require their own authority and current evidence. An authorized actor verifies the merge; Documentation Analyst records actual closure and follow-ups. Never infer merge permission from coordination or test acceptance.

The `gh` issue/PR path, repository protections and CI must be verified for each real run. Required CI missing, pending or failing is not a pass. Keep credentials, secrets, PI data and sensitive output out of wiki records. Keep supplied raw sources unchanged.

## 2026-10-18 repair evidence and limits

The approved repair follow-up reports a local README-only commit (`488375b8a998b8f8374b3258d0d9eb0f56156e31`) independently verified for its exact SHA and diff, plus focused helper, unit, mapping and local lifecycle/API checks. This is **local README content PASS only**, not acceptance of the broader workflow. Full smoke remains BLOCKED by root `package.json` conflicts preventing `npm`; UI filters/colors/connectors, restart persistence and all fleet communication edges remain untested. Full diagram GitHub steps are unauthorized/not tested. The branch-policy uncertainty recorded on 2026-10-18 was superseded by the 2026-10-19 decision; that policy update does not resolve the listed smoke or acceptance blockers. See [[workflows/issues/code-develop-loop-repair-20261018|repair specification]] and [[loops/code-develop-loop-repair-20261018|repair run record]] for attributed evidence, the DOC-WIKI-001 fix and retest gate.

## Branch-policy reconciliation

The 2026-10-19 policy is recorded in [[Branch and Release Policy Decision - 2026-10-19]]. Its top-level branch rule is supplemented by the child-issue exception in [[workflows/issues/issue-14-workflow-policy-alignment|Issue #14 workflow policy alignment]] and `.github/instructions/branch-release-policy.instructions.md`: child branches start from and target the parent feature branch. Independently test and sign off the exact feature SHA before its PR. A release candidate is an exact `develop` SHA that must pass full smoke and receive explicit Test Specialist and Platform Manager release-readiness sign-offs before a separate PR from `develop` to `master`. Candidate changes invalidate both approvals. After authorized merge, verify the resulting `master` release commit, confirm the approved version, create a new non-overwritten tag on that commit and publish/verify the GitHub release and notes. This policy is not publication authorization.

## Record locations

- Approved feature specifications: `Brain/wiki/workflows/issues/`.
- Per-request workflow audit records: `Brain/wiki/workflows/loops/`.
- Keep specifications distinct from run records; do not create either for design-only work unless its task requires the record.
- See [Workflows](../index/Workflows.md), [Agent Fleet](../index/Agent%20Fleet.md), the [2026-10-17 workflow-creation audit](loops/code-develop-loop-20261017.md), and the [2026-10-18 repair run](loops/code-develop-loop-repair-20261018.md).
- [[loops/issue-46-routing-implementation-20261216|Issue #46 Neo4j routing implementation return]] records the reported local 26/26 focused-test result, independent exact-commit acceptance blocker, named but untested live endpoint, and uncompleted publication gates.

## Local Loops workspace — partial delivery and executor status

As of 2026-10-17, local `/loops` is reachable from Overview/Administration desktop/mobile menus. It provides owner-scoped named goal definitions, New/Save/Open/Delete, separate historical attempt snapshots, a connected twelve-stage/sixteen-edge guide, selectable details, collapsible debug, request-ID copy and manual host handoff.

**Current executor is analysis-only, not the twelve-stage implementation runner.** The later local result reports a selectable Manual handoff or real Local Copilot goal-analysis executor with persisted choice, admin login/local-origin checks, external-processing consent, fixed no-tools CLI arguments and isolated nonrepository working directory. A successful analysis stops at `awaiting_review`; no coding, publishing, merging or automatic twelve-stage continuation occurs. No repository/code context is forwarded. The sensitive-goal guard is best-effort, not an OS sandbox.

The executor's earlier isolated UI Execute runs reached `running` → `awaiting_review` with goal output, zero tools and exit 0. Independent local checks resolved four P2 defects and passed 52 Node executions (45 distinct) plus three browser scripts; Developer reports `npm test` with 41 Node tests, 26 exploratory checks and all browser suites passing. **Local functional result: PASS; formal Test Specialist verdict: BLOCKED** because the fixes are dirty/untracked and not an isolated stable pushed commit. HEAD `0b7f24cf6b94d09df29e1c619a941a0dc7b79623` does not identify the tested fixes.

Developer's same-request restart report verifies live local activation: detached listener PID 19572, CLI 1.0.91 installed, and read-only health/UI/capability/loop requests returned HTTP 200. Authenticated readiness remains unknown; no live user goal or model call was made. A focused independent banner check passed 10 banner-state assertions plus the historical label, and read-only live UI verification observed 8 GETs, zero non-GET attempts and zero page errors. The banner now says **“Copilot installed - sign in and check readiness”**; installed does not imply signed-in or ready. Existing loops remain Manual unless explicitly selected and saved. See [[workflows/issues/loops-local-copilot-executor|executor specification]] and [[workflows/loops/loops-executor-20261017|executor activation/validation audit]] for provenance and user steps. The original UI fallback's 26/26 remains its own historical result.

See [[workflows/issues/loop-engineering-canvas|original UI specification and coverage]], [[workflows/loops/loops-ui-20261017|original UI handoff/test/defect audit]], [[workflows/issues/loops-local-copilot-executor|executor scope/results]] and [[workflows/loops/loops-executor-20261017|executor run audit]]. Platform Manager owns recording the actual restart result and remaining workflow gates. This local goal-analysis capability does not change the canonical workflow gates above.
