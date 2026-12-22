---
name: "Development and Release Branch Policy"
description: "Use for development branches, feature PRs, configured production release readiness, release tags and release notes."
applyTo: ".github/**"
---
# Development and release policy

Requester-authorized via parent requestId
`issue-25-git-workflow-20261205-1404` for Issue #25, effective 2026-12-05. This
policy defines agent workflow, not authorization to perform GitHub writes. The canonical workflow
specification is `Brain\Requirements\STOIQ_Git_Workflow.md`; this file expresses
its operational rules for agents. Keep provenance and source amendments
explicit. Do not claim a conflicting source was already superseded unless an
approved, dated amendment records that decision.

Resolve the production release branch from the repository's configured GitHub
default branch using `gh repo view <owner/repo> --json defaultBranchRef`. Accept
exactly `master` or `main`; if the value is missing, unavailable, or outside
this allowlist, stop and request a decision. Confirm the named remote branch
exists before preparing a release. Record the resolved value for the candidate
and recheck it before PR creation and merge. A default-branch value or branch
name does not prove branch protection. Verify protection with available
evidence; if access is denied or status cannot be verified, report that
limitation and do not claim protection is enabled. If protection is a required
release gate and cannot be verified, stop before PR creation or merge unless an
authorized human supplies acceptable evidence or resolves the requirement.

## Supplemental development governance

`docs/STOIQ_Development_Agent_Governance.md` and `GIT_STRATEGY.md` provide
supplemental guidance. Top-level feature, fix, hotfix, and maintenance branches
start from `develop` and target `develop`; child-issue branches start from the
latest parent feature branch and target that parent. Releases promote `develop`
to the resolved production release branch without `release/*` branches. If
these sources disagree, preserve the evidence and request reconciliation; do
not silently choose a source or describe a conflict as historically superseded.
Supplemental guidance does not authorize issue creation, commits, pushes, PRs,
merges, releases, settings changes, or deployments.

## Feature development

1. For top-level feature/development work, cut the branch from `develop`. Record
   the actual `develop` branch-point SHA. For a child issue, cut it from the
   latest parent feature branch and never substitute `master`, `main`, or an
   unrelated feature branch. If the required source is unavailable, stop.
2. Implement and run applicable checks on the feature branch. Obtain independent
   Test Specialist sign-off for its exact head SHA.
3. Only after that sign-off, raise the authorized feature PR with base `develop`
   for a top-level issue or the parent feature branch for a child issue. Verify
   head SHA and base; required reviews, CI and merge authorization still apply.
   Any new head commit invalidates prior acceptance and needs retesting.

## Release promotion

1. Select a release-ready candidate on `develop` and record its exact SHA.
2. Complete full smoke testing for that candidate. Before raising the release PR,
   require both the Test Specialist's explicit PASS/sign-off and Platform
   Manager's explicit release-readiness sign-off for the same SHA. Partial,
   blocked or failed smoke is not release readiness.
3. Resolve and record the configured production release branch as above. Raise
   the authorized release PR with head `develop` and base that branch (`master`
   or `main`). Recheck the configured value, remote ref and head before creation
   and merge. If `develop` advances or the candidate changes, rerun validation
   and renew both sign-offs before proceeding.
4. Merge only after required CI/reviews and human authorization. Verify the
   resulting configured production-branch merge/release commit; if integration
   changes invalidate acceptance, validate the actual result before tagging.
5. After verified merge, create a new, non-overwritten tag at that verified
   production-branch release commit, then publish a GitHub release for that tag
   with release notes. Confirm the approved version/tag first; never guess a
   version, move/delete an existing tag or tag an unrelated branch tip.
6. Verify tag -> commit, release -> tag, release notes and actual publication.
   Notes include delivered changes, linked PRs/issues, testing/sign-offs,
   breaking changes or migrations when applicable, known issues and rollback.

Lead Developer performs authorized Git/GitHub operations; Test Specialist owns
independent test evidence; Platform Manager owns release-readiness gates;
Development Manager coordinates code delivery and reports progress to Platform
Manager; Documentation Analyst records the full trace in Brain/wiki. Record
feature and release PRs separately, candidate/tested SHAs, both release
sign-offs, resolved production branch and merge SHA, tag/version, tag target
SHA, release URL and notes. Missing authority/access or evidence is blocked,
not completed. Policy edits do not rename branches, change repository settings,
or create commits, PRs, tags or releases.

## Development workspace and iteration state

Before development for a GitHub issue, use a dedicated workspace under
`..\code-development-branches\`, never inside the repository, and a branch
matching that issue. Verify the
absolute workspace, active branch and `git status --short --branch` before any
edit. Refuse code changes when the checked-out branch does not match the issue.
Report the issue number/title, active branch, absolute workspace and status at
the start of every iteration. Preserve unrelated staged, unstaged, untracked
and local-only work; stage only reviewed paths.

Record the exact issue number and URL, branch name, source and target, workspace,
and relevant local/tested SHA in the iteration evidence. When an issue comment is
authorized, include the same issue number, exact branch and actual evidence or
blocker; record its URL and do not imply a comment was posted without proof.
If GitHub writes are not authorized or available, retain the trace locally and
report the comment as not posted. Neither a branch name nor a comment proves
native GitHub Development linkage.

For the Issue #8 clean-bootstrap assignment on
`feature/8-clean-bootstrap-20261124-a`, native GitHub Development branch linkage
is not separately required; do not infer or claim it. This scoped exception
does not authorize GitHub writes or waive the remaining branch and delivery gates.

Except for the scoped exception above, link the issue branch natively on GitHub
before development when supported.
Use `gh issue develop <issue> --list --repo <owner/repo>` to verify existing
links. For a new branch, use `gh issue develop <issue> --base <source> --name
<branch> --repo <owner/repo>` or the supported issue "Create a branch" action,
where source is `develop` for a top-level issue and the latest parent feature
branch for a child. Verify the resulting branch and link. Do not create a
replacement for an existing branch without approval. If existing-branch linking
is unavailable, record the limitation and request a decision. A branch name or
commit reference alone is not native linkage.

Top-level issue branches start from `develop` and target `develop`. Child-issue
branches start from the latest parent feature branch and target that parent
branch. Synchronize children with the parent regularly, resolve conflicts on the
child, and rerun affected checks. Before child completion, verify the committed
and pushed exact head, test that head, obtain authorization to merge the child
PR, verify integration, and update issue records. Do not close the parent issue
at child completion.

Before development, validation and PR creation, run `git fetch origin`, inspect
`git status --short --branch`, and explicitly synchronize the appropriate source:
`develop` for a top-level branch, or the parent feature branch for a child.
Preserve existing user work; resolve conflicts on the issue branch, then retest.
Never force-push or rewrite history. Search open and closed issues before
starting; reuse a suitable issue or create a duplicate-free issue with objective,
scope, requirements, acceptance criteria, dependencies and risks.

Routine issue classification and creation, issue-branch creation, selective
staging, commits and pushes to the owned task branch do not require routine
confirmation. Do not mark an iteration complete while intended changes remain
uncommitted or unpushed; verify the pushed SHA equals the tested local SHA.
PR creation, merge, protected-branch writes, release publication and deployment
remain separately gated.

## PR review, conflicts and closure

Lead Developer owns technical planning, PR review and conflict coordination.
Lead Developer may approve a develop-targeting feature PR only after independent
exact-SHA tests, acceptance, CI and required review criteria pass. Lead
Developer also reviews `develop` -> configured-production-branch release PRs.
Resolve feature conflicts on the source feature branch, retest and push the
resulting exact head, then renew acceptance. Never edit a protected target
branch or bypass protection. PR approval is not merge authorization.

### Fail-closed branch and workspace cleanup

Cleanup is a separate, explicit authorization; age, inactivity, merged-PR
labels, remote branch absence, or automation are never sufficient by themselves.
Before any cleanup, audit and record the exact issue, branch, workspace, target,
PR/merge state, child dependencies, local and remote SHAs, `git worktree list`,
and `git status --porcelain --untracked-files=all`. Preserve evidence and
recovery references before an authorized deletion.

If any check is unavailable or ambiguous, or the branch/worktree contains
uncommitted, staged, untracked, unmerged, local-only, shared, or otherwise needed
work, stop and preserve it. Never reset, stash, force-remove, force-delete,
rewrite, or clean automatically. Exclude `develop`, `master`, `main`, the
resolved production branch, protected/shared branches, and every current
source/target branch from cleanup.

After a top-level branch is verified merged into `develop`, close its satisfied
issue only when authorized; delete only that exact branch after a separate
cleanup authorization and clean-state audit. After a child branch is verified
integrated into its latest parent, close the child only when authorized and
retain the parent issue and branch. Retain the child workspace until its changes
are verified in `develop`, the child issue is closed, no follow-up work remains,
and the workspace is clean. Do not remove a parent branch/workspace while any
child depends on it. Use non-forced local removal only after all checks; remote
branch deletion requires separate explicit authorization and the same exact
branch/merge/protection checks.

Record the cleanup decision, actor, date, exact commands, audited paths/status,
pre-cleanup SHAs, merge/issue/child evidence, and recovery reference. Verify the
result afterward. Keep local-only or uncertain work intact and report cleanup
as blocked rather than completed.

## Release authorization

Non-production release tags and GitHub Releases require an explicit publication
request. Lead Developer inspects existing tags and conventions, prepares an exact
verified `develop` SHA, and creates a unique prerelease tag and GitHub Release
with notes. If no version/tag convention exists, ask for a decision. Do not guess
versions, overwrite existing tags, merge to the configured production branch or
deploy production.

Production release promotion requires explicit authorization plus full-smoke
PASS and independent Test Specialist and Platform Manager sign-off for the same
candidate SHA. Resolve conflicts on the source side, rerun full smoke and renew
sign-offs for any resulting SHA. Only after separately authorized merge to the
resolved production branch verify the release commit, create a unique tag at
that exact commit, and publish the release with notes. Never move or overwrite
a tag.
