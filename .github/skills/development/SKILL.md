---
name: development
description: "Use when implementing or debugging local Node.js, vanilla HTML/CSS/JavaScript, REST, SSE, browser state, npm scripts, tests, or related delivery work."
argument-hint: "Describe the feature, bug, or command to implement."
user-invocable: true
disable-model-invocation: false
---
# Local Development

- Apply the issue-first and delivery rules in `docs/STOIQ_Development_Agent_Governance.md`, subject to `.github/instructions/branch-release-policy.instructions.md` and the authorization limits below.
- Before coding, confirm the approved scope, linked issue, measurable acceptance criteria, owner, non-overlapping files, and applicable validation. Search open and closed issues first; reuse a suitable issue or create a duplicate-free issue with objective, scope, requirements, acceptance criteria, dependencies and risks.
- Use `develop` as the source for top-level development branches and feature PRs. Use the latest parent feature branch as the source for child-issue branches and target that parent. Create or switch branches only within task scope and without endangering dirty work. Include the issue number in branch names and commit/PR references where repository conventions allow. Resolve the production release branch from the repository's GitHub `default_branch`, allow only `master` or `main`, and fail closed otherwise; follow `.github/instructions/branch-release-policy.instructions.md`.
- Keep delivery moving: ask only blocking questions, record reasonable assumptions, start the first independently ready slice, and report milestones or blockers early. Split work only when owners and file boundaries do not overlap.
- Run changed-surface tests first, then applicable regression and integration checks. Run relevant static/security analysis for security, authentication, dependency, or container changes. Smoke testing is not required for every development iteration; the Test Specialist determines suitable validation and reports its scope and evidence. This does not waive the production-release gate in `.github/instructions/branch-release-policy.instructions.md`: a production release still requires full-smoke PASS and both same-candidate-SHA sign-offs.
- Before PR, confirm acceptance criteria and business sign-off from the issue's named business owner; if none is named, the original requester is the approver. Ask Development Manager to route one request through the existing thread when sign-off is missing. Reuse approval only when it covers the current criteria; never self-approve. Track issue state truthfully; flag closely related security, performance, debt, and documentation gaps for Lead Developer.
- Routine issue classification and creation, task-branch creation, selective staging, commits and pushes to the owned branch do not require routine confirmation. PRs, merges, releases, protected-branch writes and deployments remain separately gated. Verify the pushed SHA equals the tested local SHA before reporting an iteration complete.
- After an authorized merge to `develop`, deploy to Live Candidate only through an existing approved pipeline. Verify startup, health, and applicable integrations. If authorization or a supported pipeline is missing, mark deployment not run or blocked; Live Candidate is not production release.
- Return the issue, branch, changed paths, actual checks/results, review or publication state, risks, and next owner. Mark unperformed stages as not run or blocked.
- For conflicts, report affected files and cause; resolve only assigned scope, preserve unrelated behavior, and retest. Never force-push or rewrite history.
- Report recurring process or customization gaps to Platform Manager; do not edit agent customizations from a developer assignment.

## Parallel issue workstreams and ownership

- Issue #34's manifest and reconciliation records track existing ownership and source-change impact; they do not redefine Issue #32's accountability, handoff, acknowledgment, or completion semantics. Apply the approved Issue #32/fleet rules for those behaviors.
- For an approved issue with independent slices, Lead Developer creates a versioned ownership manifest before dispatch and includes it in the same-requestId assignment messages via supported agent invocation and `POST /api/messages`. Keep the current manifest in the coordination thread and issue/run documentation only where that documentation is already authorized; no authoritative manifest database or automatic Git-change feed is provided by this workflow. Use lifecycle events for progress, not as proof of Git state.
- The manifest records: `requestId`, issue number/title, source branch and fetched source SHA, feature branch, revision, each `workstreamId`, one accountable owner, supporting reviewer, exact editable Git paths, dependencies, acceptance criteria, validation, milestone/status, and last reported source SHA. Use explicit file paths or non-overlapping directory roots; do not use ambiguous wildcards. Shared integration files are reserved for Lead Developer and are excluded from parallel ownership.
- Use this template in the assignment/result thread; it is a coordination record, not a new persistent service or a promise that event history is durable:

  ```yaml
  requestId: <parent-request-id>
  issue: <number-and-title>
  source: { branch: <develop-or-parent-feature>, sha: <fetched-sha> }
  featureBranch: <issue-branch>
  revision: 1
  workstreams:
    - id: <workstream-id>
      taskId: <distinct-task-id>
      owner: <one-registered-agent>
      reviewer: <senior-or-lead>
      paths: [<exact/repository/path>]
      dependsOn: []
      acceptance: [<observable-result>]
      validation: [<targeted-command-or-check>]
      status: assigned
      milestone: <next-checkpoint>
      lastReportedSourceSha: <sha>
  ```
- Before dispatch, normalize manifest paths as repository-relative Git paths with `/` separators; reject absolute paths, `..`, empty paths, case-only duplicates, and paths outside the approved scope. Compare conservatively case-insensitively. Any overlapping file or directory claim is a dispatch blocker until Lead Developer splits or assigns one owner. A rename, delete, generated file, unknown path, or uncertain mapping is not silently assigned.
- When workstreams share one feature checkout, developers edit only their exclusive assigned paths. Serialize branch-wide Git mutations (index/staging, commit, merge/rebase, push, branch/worktree cleanup) under Lead Developer or one explicitly designated integration owner after affected editors pause. Separate worktrees or branches require existing issue/branch authorization and linkage; do not create them implicitly.
- Lead Developer sizes ready workstreams in parallel: assign one directly to Developer and the remaining independent slices to Senior Developer. Senior Developer distributes those slices across Developer Agents 1-3 with explicit per-agent path ownership and consolidated milestone returns. Use each available developer when there is enough independent ready work; if capacity is unused, record why. Never create artificial work to fill capacity.
- Every assignment and milestone return carries the same `requestId` and its own `taskId`, manifest revision, workstream/owner, status, changed paths, checks, blocker/dependency, next milestone, and source SHA. Lead Developer collects Developer's direct updates and Senior Developer's consolidated per-agent updates at scope/start, implementation progress, integration readiness, and blocker/rebalance points. Development Manager relays overall milestone progress to Platform Manager. An idle owner with a ready independent workstream is an allocation defect: Lead Developer must either assign it safely or record why no safe work exists.
- Rebalance only after the current owner returns its exact changed paths and working-state/commit status. Confirm ownership transfer explicitly in the coordination thread and increment the manifest revision before another agent edits those paths. A blocked or early-finishing worker does not make its files unowned; never infer that work is clean, committed, or transferable.

### Develop-source change reconciliation

- No autonomous `develop`-change feed, watcher, scheduler, webhook, or reconciliation service is assumed. The supported loop is coordinator-driven and manual: at an agreed milestone or when a source-change notice is received, Lead Developer fetches the applicable source branch, verifies the issue branch and workspace, and reads actual Git status and changed paths. Messages/lifecycle events are notices, not proof of Git changes; confirm with Git.
- Compare the manifest's recorded source SHA with the fetched source ref, then inspect source changes since that SHA and feature changes since the recorded base using Git path lists (for example `git diff --name-status <recorded-source-sha>..origin/develop` and `git diff --name-only <recorded-source-sha>...<feature-branch>` for a top-level issue). For child issues use the latest parent feature ref instead of `origin/develop`. Preserve the branch/release policy. If the source SHA is unavailable, the worktree is dirty/uncertain, paths cannot be mapped, or a rename/delete or overlap is present, mark affected workstreams `needs-reconciliation` and pause edits to those paths.
- Compare normalized source-changed paths with every owned path. An overlap, conflict, dependency change, or uncertain ownership requires Lead Developer to identify affected owners, obtain their actual status, and make a scoped reconciliation plan before synchronization. Do not overwrite, stash, reset, restore, clean, force-push, or silently reassign dirty/shared work. Resolve synchronization conflicts only on the authorized issue/feature branch, never on `develop`, and only under existing authorization and branch policy; then rerun changed-surface checks, update the source SHA and manifest revision, and notify all owners. Disjoint paths may continue only when the owner confirms there is no dependency or interface impact.
- This procedure reports and coordinates reconciliation; it does not automatically merge, rebase, reassign, close issues, delete branches, publish, or guarantee conflict-free integration. If supported invocation or Git evidence is unavailable, report the exact blocker and retain the current owners and work.
- Branch Synchronization Agent is an optional manual role only when the host can actually invoke it. It has no scheduler or autonomous `develop` monitoring. Give it one explicit issue/owner/manifest revision, exact workspace and issue branch, verified source SHA, complete changed paths, authorized action, and affected checks. It may synchronize only that assigned issue branch; it must not write another owner's branch or a protected target, force-push, rewrite history, resolve conflicts, or clean/delete work. If the host cannot invoke it, Lead Developer uses this manual procedure and records the exact limitation; an event or message alone is not a handoff.

## Local implementation

- Inspect the current files, package scripts, and runtime before editing.
- Use Node.js built-ins and existing dependencies first.
- Keep frontend state derived from API or event-stream data. Do not add fake live activity.
- Preserve event ordering, request replacement, idle/completed precedence, and persistent history.
- Validate REST endpoints, SSE delivery, browser synchronization, and npm scripts after changes.
- Keep accessibility, keyboard use, responsive layout, and safe input handling.
- Do not install dependencies unless required. State the reason before adding one.
- Report the exact command, URL, endpoint, or remaining runtime prerequisite when verification is blocked.
