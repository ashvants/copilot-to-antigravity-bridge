---
name: code-develop-loop
description: "Use for loop engineering, the Code Develop Loop, or an auditable research-to-issue-to-code-to-test-to-PR workflow with Platform Manager approval, Brain records, GitHub CLI, and explicit merge gates."
---

# Code Develop Loop

## Purpose and mode

Coordinate the existing roles; do not create duplicate agents:

| Logical role | Invocation name | Canonical event ID | Owns |
| --- | --- | --- | --- |
| Platform Manager | Platform Manager | platform-manager | Intake, operational research decisions, workflow coordination and approval gates |
| Development Manager | Development Manager | development-manager | Code-development coordination, progress tracking, and updates to Platform Manager |
| Lead Developer | Lead Developer | lead-developer | Technical planning, resource allocation, code/PR review, and release-note preparation |
| Senior Developer | Senior Developer | senior-developer | Developer supervision, code/PR review, and progress consolidation |
| Branch Synchronization Agent | Branch Synchronization Agent | branch-synchronization-agent | Manually reconciles verified source-change evidence for one explicitly authorized issue branch; no scheduler or autonomous monitoring |
| Research Analyst | research-analyst | research-analyst | Read-only evidence and alternatives |
| Documentation Specialist | Documentation Analyst | documentation-analyst | Issue specification, audit record and linked Brain/wiki updates |
| Developer team | developer, Developer Agent 1, Developer Agent 2, Developer Agent 3 | developer, developer-agent-1, developer-agent-2, developer-agent-3 | Approved parallel implementation in non-overlapping workstreams |
| Tester | test-specialist | test-specialist | Independent acceptance at an exact commit |

CEO retains business/customization authority. Secretary may route intake and follow-up; neither is a second loop coordinator.

Creating or amending this workflow is **design-only unless the user also explicitly requests an execution test**. Run only the authorized test operations. For an actual feature run, record which operations the user authorized. Publication, merge and branch deletion have distinct authorization gates. Never infer authority from an agent recommendation or CLI access.

## Delivery cadence

Keep required gates, but do not add duplicate approvals or repeat unchanged work. Reuse valid evidence for the same scope and exact SHA; start ready independent work in parallel, run changed-surface checks first, and ask only blocking questions. Full smoke, independent acceptance, issue documentation, and publication gates remain mandatory where specified. See `.github/skills/development/SKILL.md` for issue-first delivery and scope-sized validation.

## Execution mode and checkpoints

- **Full engineering run:** follow every stage below. Stop at the first unmet gate; do not replace the workflow with a direct edit because the task is small.
- **Local-only execution test:** when the user requests a local test commit without publication authority, retain research -> approval -> linked specification -> Development Manager -> Lead Developer -> developer implementation -> Lead Developer reviewed local commit -> independent exact-local-SHA acceptance -> documentation. Record issue/push/PR/merge as not authorized and not tested. Use a separate test branch/worktree so existing dirty edits and branch remain untouched. Source branch and local test branch still need actual recorded SHAs; issue-numbered naming is not applicable without an authorized issue.
- **Resume:** inspect the existing run record and actual evidence, then continue the first unmet gate. A prior HTTP error is not a reason to restart the entire run or abandon a task without attempting a corrected, validated payload.

Platform Manager remains the overall loop coordinator. Development Manager owns code delivery coordination and progress reporting; Lead Developer owns technical execution planning and PR/release-note work. At every checkpoint, return the actual stage, owner, requestId/taskId, evidence, next gate and blocker. Only claim full completion after all required authorized stages and validation returned. A local commit is not full diagram completion.

Instructions guide agents; they are not a scheduler, executable pipeline, branch protection, or a deterministic enforcement mechanism. If supported invocation or required tools are absent, report `BLOCKED` and the exact missing capability. Do not impersonate another role's execution or approval.

## Sources and policy reconciliation

Sources: `maps\code develop loop.drawio` and `Brain\Product Development\loop.md`. Preserve them unchanged. Follow the [complete node/edge mapping](./references/diagram-contract.md), including research refinement, test failures and final documentation. The diagram has separate push/testing paths, blanket `git add .`, and a combined PR/merge node; the prose ends partway through closure. This workflow adds explicit ordering, selective staging and closure gates. Record these safety/policy differences; do not promise literal equivalence.

Follow `.github/instructions/branch-release-policy.instructions.md`, the canonical workflow specification at `Brain\Requirements\STOIQ_Git_Workflow.md`, and supplemental `GIT_STRATEGY.md`. Record `sourceBranch`, actual source SHA, `featureBranch` and `prTargetBranch` separately. Top-level branches cut from `develop` target `develop`; child-issue branches cut from the latest parent feature branch target that parent. Resolve the production release branch from the repository's GitHub `default_branch`, allow only `master` or `main`, and fail closed otherwise; release PRs are separately `develop` -> that branch. Preserve source provenance and report unresolved document conflicts instead of silently choosing a policy. Do not rename branches or silently enable early draft PRs/auto-merge. For new approved issue branches use `issue-<issue-number>-<short-description>` and PR-after-testing; retain the explicit legacy Issue #8 exception below and report conflicting repository enforcement instead of silently changing policy.

## Audit and handoff contract

Use one `requestId` per run and a distinct `taskId` per bounded assignment. Platform Manager remains overall coordinator; Development Manager coordinates the code-delivery subflow. Record owner, inputs, expected output, editable paths, dependencies, acceptance criteria, validation and approval state. Invoke the actual recipient, require same-ID acknowledgment, and collect the actual return before advancing.

Publish prompt first, then lifecycle requests, heartbeat at least every 60 seconds during long work, and a truthful terminal status. Use `/api/agent-events` for lifecycle and `/api/messages` for communications. An API receipt or retry tick is not an invocation or recipient acceptance. Do not overwrite another live request.

Use [Send-LoopReport.ps1](./scripts/Send-LoopReport.ps1) on Windows; do not pass inline JSON through native `curl.exe` or another native-command quoting layer. The helper accepts nonempty string request and task IDs, including non-GUID IDs, without normalization; it serializes UTF-8 JSON, rejects invalid statuses before POST, preserves both IDs in message content, and throws on HTTP failure. Its fixed sender/recipient allowlists include `development-manager`, `lead-developer`, `senior-developer`, and `developer-agent-1` through `developer-agent-3`. `status` is required only for `request` and must not be supplied for `prompt`, `heartbeat`, or `message`. Lifecycle events carry the request ID and prefix activity with the task ID; messages also carry both IDs inside their content. Examples (replace IDs with the actual run/task):

The helper uses the repository's configured `https://localhost:4173` endpoints and no redirects. The loopback server certificate must be trusted by the reporting client and valid for `localhost`; retain normal certificate validation and never bypass TLS verification. If the listener is unavailable or certificate trust fails, report the exact connection failure as reporting unavailable for coordinator relay. Do not claim a prompt, lifecycle update, or message was sent when transport fails.

The optional `-CaCertificatePath` pins a CA and still checks the certificate chain and hostname, but disables revocation checking for that request. For Issue #19, its use is approved only for the isolated synthetic localhost fixture. Use normal system trust for other reporting unless that limitation is explicitly approved.

```powershell
$report = '.github\skills\code-develop-loop\scripts\Send-LoopReport.ps1'
& $report -Kind prompt -AgentId developer -RequestId $requestId -TaskId $taskId -Title 'Prompt received' -Activity 'Accepted scoped implementation assignment'
& $report -Kind request -AgentId developer -RequestId $requestId -TaskId $taskId -Status working -Activity 'Implementing approved specification'
& $report -Kind heartbeat -AgentId developer -RequestId $requestId -TaskId $taskId -Activity 'Implementation in progress'
& $report -Kind message -AgentId developer -To lead-developer -RequestId $requestId -TaskId $taskId -Message $result
& $report -Kind request -AgentId developer -RequestId $requestId -TaskId $taskId -Status completed -Activity 'Scoped implementation returned to Lead Developer; parent acceptance pending'
```

Lifecycle statuses are lowercase `idle`, `working`, `processing`, `blocked`, `retry`, `review`, `busy`, `dnd`, `completed`, `stale`. `APPROVED`, `TESTING PASSED`, `TESTING FAILED`, `BLOCKED`, `needs-decision`, `accepted`, `running` and `in_progress` are **not** lifecycle statuses. Put decisions/verdicts inside the message. On a rejected payload, retain the actual error, correct local serialization/status errors, and retry the corrected report once; never weaken API validation, claim success, or retry the engineering action blindly. If transport remains unavailable, return the actual result/blocker for attributed coordinator relay.

Use the supported agent-invocation tool, not an assumed tool name. A synchronous task returns its bounded result and may not accept later messages. Use a background agent only when independent work exists and same-task follow-up is needed; retain its returned agent ID and await notification before reading. Do not claim an API message or write to an unsupported synchronous child resumed execution.

If a worker lacks reporting tools, report that limitation; the coordinator may relay its actual acknowledgment/result with explicit attribution. Workers finish bounded tasks after returning evidence; coordinator owns parent testing, documentation, approvals and closure. A failed handoff is `BLOCKED`, not invented activity.

Documentation Analyst maintains a single run record at `Brain\wiki\workflows\loops\<run-slug>.md` using [the run record](./references/run-record.md), and an approved specification at `Brain\wiki\workflows\issues\<issue-slug>.md` using [the issue specification](./references/issue-specification.md). Use existing pages when resuming; never overwrite unrelated records. Link both from a workflow MOC. Before the first documentation handoff, keep intake/research/decision evidence in the session and actual coordinator messages, then persist it together.

Keep raw sources separate. Store paths, concise summaries and sanitized evidence, never credentials, tokens, personal information or sensitive output. Put voluminous sanitized logs/screenshots in approved artifact storage and link them. Never fabricate links, command output, changes or approvals.

## 1. Intake — Platform Manager

Clarify goal, in/out scope, measurable success criteria, constraints, risks, definition of done, repository, change type, source branch, PR target, required reviewers/CI, rollback, and authorized operations. Record assumptions and ask about material ambiguity. Missing security, production, access, data-loss or secret-handling decisions block execution.

Inspect dirty/staged/untracked files and current branch before mutations. Identify user-owned work to preserve. Do not stash, discard, commit or switch it unsafely. If it conflicts with planned work, ask for a separate worktree or other approved isolation.

## 2. Research — Research Analyst

Investigate connected code, documentation, tests, dependencies/versions, standards, existing alternatives, issues/PRs/history when accessible, and migration/performance/accessibility/security/rollback risks. Use available tools and supplied sources; no access means an explicit limitation.

Return a concise report with problem/current state, file/line or source evidence for material claims, verified facts versus assumptions, alternatives/rejections, proposed approach, expected paths, dependency changes, test/documentation plans, risks/mitigations and unresolved questions. Recommend no change when justified. Return to Platform Manager, not an independent approval queue.

## 3. Research gate — Platform Manager

Record one decision with reviewer, date, exact research revision, approved scope and rationale:

- `APPROVED`: proceed only within that recorded scope.
- `APPROVED WITH CHANGES`: list amendments; incorporate them and record final `APPROVED` before the next stage.
- `DECLINED`: stop this proposal; any revised proposal needs new research/review.
- `NEEDS MORE RESEARCH`: assign bounded questions, then review the new revision.

No issue, branch or implementation before final approval. Operational research approval does not approve new customization/business scope, publication or merging. A direct user request authorizes only its stated customization scope; expanded recommendations need the applicable CEO/user approval.

## 4. Issue specification — Documentation Analyst

Persist the approved research, actual decision and issue specification in Brain/wiki. Include title, existing labels/type, summary/background, numbered testable acceptance criteria, technical approach, expected files, dependencies, test matrix/commands, documentation, risks, rollback, branch fields, required approvals and references. Propose `issue-<issue-number>-<short-description>`; keep the issue number as a placeholder until the real number is known.

Return actual file paths and MOC links to Platform Manager. Coordinator checks completeness against the approved approach. Missing documentation/approval prevents publication; a template filled with unknowns is not an approved specification.

## 5. Duplicate search and issue — Lead Developer

Require `gh --version`, `gh auth status`, repository identity/permissions and available labels. Routine issue creation is authorized for the approved scope; PR, merge and release publication remain separately gated. If `gh` is missing or authentication fails, return `BLOCKED`; do not silently substitute an API/browser workflow.

Search both open and closed issues with representative terms. Inspect potential duplicates; record query/results and reuse/update an existing issue only by explicit coordinator/user decision. Do not create a duplicate just to obtain a branch number. Inspect the repository's existing labels before selecting them; label creation needs authorization.

PowerShell examples (replace all placeholders; never execute them literally):

```powershell
gh issue list --repo <owner/repo> --state all --search "<terms>" --limit 50 --json number,title,state,url
gh label list --repo <owner/repo> --limit 100
gh issue create --repo <owner/repo> --title "<approved-title>" --body-file "Brain\wiki\workflows\issues\<issue-slug>.md" --label "<existing-label>"
```

Capture the actual issue URL/number and verify repository/title/labels. Update the run/spec with actual identifiers; do not invent them if creation failed.

## 6. Feature branch — Lead Developer

Use the dedicated issue workspace under `..\code-development-branches\` and verify the checked-out issue branch before edits, builds, tests or commits. At each iteration report issue number/title, active branch, absolute workspace and `git status --short --branch`. Top-level source and target are `develop`; child source and target are the latest parent feature branch. Fetch origin and synchronize the correct source without rewriting history or disturbing user work. When policy or assignment requires native linkage, link the branch natively and verify `gh issue develop <issue> --list --repo <owner/repo>`. If native linking fails, report the exact blocker; never create a replacement branch for existing work without approval.

For Issue #8 clean-bootstrap on `feature/8-clean-bootstrap-20261124-a`, native linkage is not separately required; issue number in branch/comment provides traceability, not proof of a native link. Do not claim a link without verification. Other branch and approval gates remain in force.

Example for a new branch (replace placeholders; use `gh issue develop` only
when native linkage is required and authorized). A failed list or any existing
link stops creation; inspect and reuse an appropriate existing branch or obtain
a decision rather than creating a replacement.

```powershell
$issue = '<issue-number>'
$repo = '<owner/repo>'
$source = '<source-branch>'
$branch = 'issue-<issue-number>-<short-description>'

git fetch origin
if ($LASTEXITCODE -ne 0) { throw 'Fetch failed; stop.' }
git status --short --branch
if ($LASTEXITCODE -ne 0) { throw 'Status check failed; stop.' }
$links = @(gh issue develop $issue --list --repo $repo 2>&1)
if ($LASTEXITCODE -ne 0) { throw 'Native linkage lookup failed; stop.' }
if (@($links | Where-Object { -not [string]::IsNullOrWhiteSpace("$_") }).Count -ne 0) {
    throw 'Existing link found; inspect it before proceeding.'
}
gh issue develop $issue --repo $repo --base $source --name $branch
if ($LASTEXITCODE -ne 0) { throw 'Branch creation failed; stop.' }
$createdLinks = @(gh issue develop $issue --list --repo $repo 2>&1)
$branchSuffix = '(?:^|/)' + [regex]::Escape($branch) + '/?$'
if ($LASTEXITCODE -ne 0 -or
    -not ($createdLinks | Where-Object { "$_".Trim() -cmatch $branchSuffix })) {
    throw 'Created branch linkage not verified; stop.'
}
```

Stop if a step fails; PowerShell does not short-circuit a semicolon-separated command sequence. Reuse an existing branch only after verifying issue/scope/base. Record source SHA, actual feature branch and independent PR target in the issue/run record.

An issue number in a name/comment is traceability, not GitHub's native Development link. When native linkage is required, use a supported, authorized linked-branch mechanism and verify it. If unavailable, record linkage as blocked/limited instead of claiming it exists.

## 7. Implement — Developer team / Platform Manager

Lead Developer sizes the approved implementation into independent, non-overlapping workstreams and maintains the versioned ownership manifest and manual source-change reconciliation defined in `.github/skills/development/SKILL.md` (“Parallel issue workstreams and ownership”). Allocate in parallel: Developer owns one workstream directly; Senior Developer distributes the remaining workstreams across Developer Agents 1-3 and consolidates their progress, reviews, and blockers back to Lead Developer with the same identifiers. Do not leave a registered developer idle while an independent approved workstream is unassigned; record why when parallelization is not possible. No autonomous develop-change feed or reconciliation service is assumed.

Branch Synchronization Agent is a separately defined manual role, not a scheduler or automatic watcher. Use it only when the host can actually invoke it and the assignment names one exact issue branch/workspace, owner, manifest revision, source SHA, changed-path evidence, authorization, and validation. It may route conflicts only through supported agent invocation and may synchronize only that assigned issue branch. If the role is unavailable in the host, Lead Developer performs the existing manual reconciliation procedure and records the limitation; do not claim a background agent or automatic synchronization.

Developer changes only approved application/test/docs paths; Platform Manager owns customization unless the user explicitly authorizes a bounded assignment to another owner. Coordinate separate ownership; never concurrent-edit the same file. Preserve existing style, architecture, localization, compatibility and error handling. Reuse dependencies; install/restore only after manifest changes or an actual missing-dependency failure.

Add/update tests and related docs. A new material risk, unsafe approach or expanded scope stops implementation and returns to research/approval. Stop and escalate security, production, data-loss, secrets or access risks; never hide them in a success result.

## 8. Local checks — Developer team

Discover real package/build/CI scripts. Run applicable lint, type checks, unit/integration/regression tests, build and smoke tests; do not blindly run nonexistent scripts, add unrelated tooling, or install dependencies by habit. Record each missing/not-applicable check and justification. If required checks are absent, request the smallest approved validation plan; absence is not a pass.

Run narrow tests first, then required regression/full applicable smoke. Use isolated runtime/history/config when testing mutating APIs, never live unrelated work. Fix failures within scope or return `BLOCKED`. Capture exact commands, result counts, sanitized output/artifacts and residual risk. UI changes require actual screenshots/recordings when available; inaccessible capture is an explicit evidence gap.

## 9. Selective commit and push — Lead Developer

Routine selective staging, commits and pushes to the owned task branch do not require routine confirmation. Inspect remote, branch, complete staged diff and secrets/unrelated-file risks. Stage only reviewed scope; do not use blanket staging on a dirty tree.

```powershell
git status --short --branch
git diff
git add -- <specific-approved-paths>
git diff --cached --check
git diff --cached
git commit -m "feat(<scope>): <summary>" -m "Refs: #<issue-number>" -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
git push -u origin <featureBranch>
git rev-parse HEAD
```

Check every command outcome. Verify remote head equals local SHA and record it. No force-push or history rewriting. A commit/push failure blocks downstream testing/PR on that published SHA. Return evidence and actual SHA to Development Manager, which updates Platform Manager; worker completion is not parent acceptance.

## 10. Independent acceptance — Tester

Platform Manager invokes `test-specialist` after Development Manager returns the stable Lead Developer SHA in full mode, or the actual local commit SHA in explicitly local-only mode; independent test planning may start earlier. Lead Developer tracks test-report progress. Test a clean/isolated checkout of that exact SHA, not additional uncommitted files. Verify checkout/head and record repository, branch, SHA, environment and timestamp. Local-only acceptance never satisfies remote-head, CI, PR or merge gates.

Map every acceptance criterion to actual command/steps, expected/actual result and evidence. Include smoke/regression, documentation, appropriate permission/accessibility/performance checks, and UI artifacts. Distinguish transport testing from actual agent-execution tests. A partial matrix is not a full smoke pass.

Return exactly one verdict:

- `TESTING PASSED`: all required criteria/checks passed for the recorded SHA; justified non-applicable checks recorded.
- `TESTING FAILED`: reproducible defects with IDs, severity, owner, expected/actual behavior, steps, paths and evidence; coordinator routes fixes and retest.
- `BLOCKED`: exact missing prerequisite, approval, access or evidence, with next owner/action; never convert unrun checks into pass.

Defect fixes produce new commits/pushes and a new exact-SHA retest. **Any new commit invalidates prior acceptance**, including documentation-only commits. Route application defects through Development Manager and Lead Developer to the assigned developer. Do not let a developer approve its own independent acceptance or treat a test verdict as merge authorization.

## 11. Pull request — Lead Developer / Platform Manager

Only after independent Tester `TESTING PASSED` and sign-off for the actual feature remote head, business sign-off from the issue's named owner or original requester, complete docs, and authorized feature PR publication. Target `develop` for top-level issues or the parent feature branch for child issues. Development Manager routes a missing sign-off once through the existing thread. Reuse approval only when it explicitly covers the current criteria; otherwise request it once through the coordinator. Recheck SHA and base immediately before creation. This is not a release PR.

After an authorized merge to `develop`, deploy to Live Candidate only through an existing approved pipeline and with applicable deployment authorization. Verify startup, health and applicable integrations. If authorization or a supported pipeline is missing, mark deployment not run or blocked. Live Candidate is not production release.

```powershell
gh pr create --repo <owner/repo> --base <prTargetBranch> --head <featureBranch> --title "<approved-title>" --body-file "<approved-pr-body-path>"
gh pr checks <pr-number> --repo <owner/repo>
gh pr view <pr-number> --repo <owner/repo> --json url,headRefOid,baseRefName,reviewDecision,statusCheckRollup
```

PR body: summary, actual linked issue (`Closes #N` when appropriate), changes, criteria/test evidence and tested SHA, screenshots/recordings for UI changes, documentation, limitations, rollback, CI status and required reviews. Preserve later CI results in the audit record; never announce pending checks as passed.

Do not create an early/draft PR to bypass this workflow gate. If repository policy requires one, stop for a recorded policy decision. New head commits or changed material requirements reopen validation.

## 12. Merge and closure — authorized actor / Documentation Analyst

Platform Manager verifies, but does not gain GitHub write/merge authority merely by coordinating. Lead Developer or another explicitly authorized actor performs external actions.

All gates must be recorded and current for the PR head:

1. Human authorization for merge and chosen repository-supported strategy.
2. Actual head matches the independently tested SHA; material base changes/conflicts require reevaluation/retest.
3. Required CI checks exist and pass; none pending, failing or missing. No checks is not “CI passed”; request CI setup/explicit policy resolution and remain blocked under the required-CI gate.
4. Required reviewer approvals and branch protections satisfied, acceptance criteria met, docs complete, no unresolved security/privacy/access/scope blockers.
5. Verify merge outcome through GitHub, recording PR/merge SHA and date; an accepted CLI request or auto-merge setting is not proof of merge.

Use `gh pr merge` only after those gates and explicit approval; never bypass protections/admin checks or enable auto-merge implicitly. No merge action is executed by this instruction.

Documentation Analyst records the verified merged result and final follow-ups in Brain/wiki. Verify issue state; close it only after its scope is satisfied and closure is authorized. Create deferred-work issues only after duplicate search and publication approval. Follow the branch policy's fail-closed cleanup audit; never remove dirty, shared, protected, unmerged, local-only, or uncertain state, and never force-remove. Delete only the exact eligible branch or workspace after separate authorization and recovery/audit evidence. Retain child workspaces until the child's changes are verified in `develop`, its issue is closed, no follow-up work remains, and all clean-state checks pass. Record cleanup done, declined or blocked, rather than inventing it.

For a child issue, verify integration into the parent before closing the child or deleting its exact branch; keep the parent open. Retain the child workspace until its changes are also verified in `develop`, the child issue is closed, no further development is needed, and the workspace has no uncommitted, untracked, unmerged or otherwise needed work. Apply the same clean-workspace and closed-issue checks to top-level workspace removal after verified merge to `develop`.

If final knowledge-base updates need another commit/PR, route them through approved validation/publication without claiming an uncommitted record is on the remote. Parent ends with actual artifact/issue/PR links, test/CI/approval evidence, unresolved follow-ups and truthful status (`completed` for authorized scope, otherwise `blocked`). “Review-ready” and “merged/closed” are different outcomes.

## 13. Release promotion and tagged release

Feature integration into `develop` is not a production release. For an authorized release, select the exact release-ready `develop` candidate SHA and complete full smoke testing. Require explicit Test Specialist PASS/sign-off **and** Platform Manager release-readiness sign-off tied to that same SHA before raising the release PR. Any new candidate commit invalidates both approvals; retest and renew them. A partial or blocked matrix cannot advance.

Lead Developer raises the separately authorized release PR with head `develop`, base the configured production branch resolved from GitHub `default_branch` (`master` or `main` only), and both sign-offs/test evidence. Reverify configuration, remote ref, head/base and required CI/reviews before authorized merge. Verify the resulting production-branch merge/release commit and any integration changes before tagging.

After verified merge and explicit tag/release publication authority, confirm the approved version/tag, reject an existing tag rather than move it, create the new tag at the verified configured production-branch release commit and publish the GitHub release for that tag with release notes. Verify remote tag -> commit and published release -> tag/notes. Documentation Analyst records candidate SHA, full smoke, both sign-offs, release PR, resolved production branch, merge SHA, tag target, release URL and notes. No guessed version, silent tag overwrite, automatic publication or fabricated release.
