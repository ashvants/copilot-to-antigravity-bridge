---
title: "Branch and Release Policy Decision - 2026-10-19"
type: policy-decision
source_paths:
  - ".github/instructions/branch-release-policy.instructions.md"
  - "GIT_STRATEGY.md"
  - "agent-events.json"
related:
  - "[[Code Develop Loop]]"
  - "[[Fleet Coordination]]"
  - "[[Workflows]]"
  - "[[workflows/issues/code-develop-loop-repair-20261018|Code Develop Loop repair specification]]"
  - "[[workflows/loops/code-develop-loop-repair-20261018|Code Develop Loop repair run - 2026-10-18]]"
status: active
created: 2026-10-19
updated: 2026-10-19
---

# Branch and Release Policy Decision

**Status:** Historical user-approved policy, effective 2026-10-19. Its unconditional branch-source and target statements are superseded by the child-issue exception in [[workflows/issues/issue-14-workflow-policy-alignment|Issue #14 workflow policy alignment]]. Release gates remain subject to the current branch policy. This record does not authorize Git/GitHub writes, PRs, merges, tags or releases.

## Feature/development work

- Cut every new development/feature branch from `develop`; record its actual branch-point SHA. Never substitute `master`, `main` or another feature branch. If `develop` is unavailable, stop rather than inventing a fallback.
- Implement and run applicable checks on the feature branch. Obtain independent Test Specialist sign-off for the exact feature head SHA.
- Only after sign-off may an authorized feature PR target `develop`. Verify head and base; required reviews, CI and merge authorization still apply. Any new head commit invalidates prior acceptance and requires retesting.

## Release promotion

- Select and record an exact release-candidate SHA on `develop`.
- Complete full smoke for that candidate. Before a release PR, require both explicit Test Specialist PASS/sign-off and Platform Manager release-readiness sign-off for the same SHA. Partial, failed or blocked smoke is not release readiness.
- The separate release PR is `develop` → `master`, never `main`. Recheck the head before PR creation and merge. If `develop` advances, rerun candidate validation and renew both sign-offs.
- Merge only with required CI/reviews and human authorization. Verify the resulting `master` merge/release commit; if integration changes invalidate acceptance, validate the actual result before tagging.
- Confirm the approved version/tag first; never guess a version. After verified merge, create a new, non-overwritten tag at that verified `master` release commit, then publish the GitHub release for that tag with release notes.
- Verify tag → commit, release → tag, notes and actual publication. Notes cover delivered changes, linked PRs/issues, testing/sign-offs, applicable breaking changes/migrations, known issues and rollback.
- Missing evidence, authority or access is blocked, not completed. Policy approval is not authorization to execute publication.

## Traceability and supersession

Developer owns authorized Git/GitHub operations; Test Specialist owns independent test evidence; Platform Manager owns readiness gates; Documentation Analyst records actual outcomes, SHAs, PRs, sign-offs, merge commit, version/tag, release URL and notes. Preserve actual feature and release PRs as separate events.

This decision supersedes older suggestions to use `main`, choose another feature source, merge features directly to `master`, or leave the develop/master/main question unresolved. It updates current branch guidance in [[Code Develop Loop]] and [[Fleet Coordination]], and specifically supersedes the unresolved branch-policy statements in the 2026-10-18 [[workflows/issues/code-develop-loop-repair-20261018|issue specification]] and [[workflows/loops/code-develop-loop-repair-20261018|run record]]. Earlier dated statements remain historical. It does not resolve unrelated smoke, testing, implementation or publication gaps.

Sources available and read for this record: `.github/instructions/branch-release-policy.instructions.md` (user-approved policy, effective 2026-10-19) and `GIT_STRATEGY.md` (current repository strategy; read as requested). The policy instruction is the controlling source for the approved branch/release gates.

## Test Specialist validation follow-up — 2026-10-19

**Local documentation outcome:** completed. The approved source/target uncertainty is resolved by the user-approved 2026-10-19 policy above. The independent policy-consistency audit passed; this is not exact-changed-SHA acceptance or release-readiness sign-off.

Test Specialist returned `PASS` for policy consistency and `BLOCKED` for full application/fleet smoke and formal exact-SHA acceptance. The report was returned to Platform Manager under requestId `1632968d-950c-4c54-997a-a9516d35d961`, taskId `validate-branch-release-policy`; the bounded final documentation task is `persist-policy-validation`. Evidence recorded in `agent-events.json`:

- Audited 32 customization files and 38 branch-policy references; found zero customization conflict-marker files. All six reviewed wiki frontmatters were valid, and 94 wiki links resolved with zero unresolved links.
- 47 reporting-helper contract checks and 11 Node tests passed. Read-only live health, root and state endpoints returned HTTP 200; state showed eight agent IDs and zero missing parent links. The actual same-task helper report was observed in the live UI/SSE.
- The tested branch was `feature/3-agent-promotion-fleet-expansion` at HEAD `7cb23c35514ff4ce765e6ab86ec6d9954e32505f`; the worktree was already dirty (79 paths, zero staged) at intake. Policy edits were not in that HEAD, so no exact changed-SHA sign-off applies.
- Full smoke remains blocked: the pre-existing `package.json` conflict markers make JSON parsing fail at line 12, and the matrix remains incomplete for lifecycle/API negatives, UI filters/colors, connector behavior, performance, persistence/restart, and full fleet communication/ordered workflow. No full smoke or release sign-off is claimed.
- No commit, PR, merge, tag or release was executed or authorized by this policy task. The package conflict and full-smoke gaps remain outstanding; they were not repaired or otherwise resolved here.
