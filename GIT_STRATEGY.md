 # Git Strategy (Simple Guide)

**In one sentence:** top-level development branches start from `develop`; child-issue branches start from their parent feature branch; tested changes merge through reviewed pull requests, and an independently smoke-tested, explicitly approved release candidate is promoted from `develop` to the configured protected release branch (`master` or `main`).

`develop` is the shared integration branch for ongoing development. The repository's GitHub `default_branch` setting selects the release branch and must be exactly `master` or `main`; if it is unavailable or has another value, stop and ask the repository owner. Do not change this setting as part of development. Top-level feature, fix, hotfix, maintenance, and other development branches start from `develop`—never from the release branch, a release tag, or another feature branch. Child-issue branches start from the latest parent feature branch and target that parent. Release promotion is a pull request from `develop` to the configured release branch, not a development branch cut from it.

Diagrams use Mermaid. GitHub draws them automatically.

---

## 1. The problem we are solving

- People work in **different timezones**. If you ask a question, the answer may come 12 hours later.
- Some features **depend on other features**.
- Two people may change the **same file** and clash (a "conflict").

**Main idea:** waiting is the real cost. So every rule below is there to reduce waiting and keep changes small.

---

## 2. The 7 rules

| # | Rule | Example |
|---|------|---------|
| 1 | The configured release branch (`master` or `main`) is protected | Nobody pushes straight to it. Releases go through a pull request (PR). |
| 2 | Top-level development starts from `develop`; child issues start from the parent branch | Top-level PR targets `develop`; child PR targets the parent. |
| 3 | Branches live 1-3 days | Start Monday, merged by Wednesday. Not 3 weeks. |
| 4 | Small PRs (under ~400 changed lines) | "Add export button" is one PR. "Rewrite the dashboard" is five PRs. |
| 5 | Squash merge | 10 messy commits become 1 clean commit on the target branch. |
| 6 | Unfinished work hides behind a flag | Merge the new feature into `develop`, but switched off. |
| 7 | Releases are tags on the configured release branch | Smoke-test and approve an exact `develop` candidate, promote it by PR, then tag the verified merged release commit. |

## Issue workspace and closure rules

Use branch name `issue-{number}-{short-description}`: lowercase, hyphen-separated, with no more than three words after the issue number. Before work on any GitHub issue, use a dedicated workspace under `..\code-development-branches\`.
The workspace must correspond to the issue branch and have that branch checked out. Report the issue number and title,
active branch, absolute workspace path and `git status --short --branch` at the start of every iteration. Refuse code
changes if the branch does not match the issue. Preserve dirty and local-only work; stage reviewed paths selectively.

Link the issue branch through GitHub's native Development link before development. Verify existing links with
`gh issue develop --list <issue> --repo <owner/repo>`. For a new branch, create it through `gh issue develop` or the
issue's supported `Create a branch` UI action. Branch names and commit references are not native linkage.

Top-level branches start from `develop` and target `develop`. Child branches are the one exception: they start from
the latest parent feature branch and target that parent; the parent itself originated from `develop`. Synchronize
child work regularly, resolve conflicts on the child branch, retest and push the tested head. Child completion may
close the child and delete only the child branch after integration into the parent; it does not complete or close the
parent issue.

After a branch is verified integrated into its required target and its issue is satisfied, cleanup requires separate
authorization and verification of the merge, issue state, branch ownership, and workspace isolation. Never delete
`develop`, the configured release branch, protected/shared branches, or branches with needed work. Remove only a clean,
isolated issue workspace, without `--force`; delete a local branch only with a non-forced safe delete. Dirty, shared,
unmerged, untracked, staged, local-only, or otherwise needed work blocks cleanup. Age or a missing remote branch alone
never makes a workspace eligible. Record the checks, authorization, exact paths, and recovery steps in an audit log.
Keep a child workspace until its changes are verified in `develop`, the child issue is closed, and all cleanup
conditions hold. Stale-workspace review must fail closed and preserve anything uncertain.

---

## 3. The everyday flow

```mermaid
flowchart LR
    A[Get latest develop] --> B[Make a short-lived branch from develop]
    B --> C[Implement and test]
    C --> D[Independent Tester signs off exact feature SHA]
    D --> E[Open feature PR to develop]
    E --> F[Required CI and human review]
    F --> G[Authorized human merges]
    G --> H[develop]
    H --> I[Full smoke + Tester and Platform Manager sign-off on exact release candidate SHA]
    I --> J[Release PR: develop to configured master or main]
    J --> K[Required checks and authorized human merge]
```

### Example: Priya fixes a bug

```powershell
# From the repository checkout, with the issue already approved:
$issue = 123
$repo = '<owner/repo>'
$branch = 'issue-123-sse-reconnect'
$linked = @(gh issue develop $issue --list --repo $repo)
if ($LASTEXITCODE -ne 0) { throw 'Could not verify issue branch linkage.' }
if ($linked.Count -ne 0) { throw 'An issue branch already exists; inspect and reuse it.' }
gh issue develop $issue --base develop --name $branch --repo $repo
if ($LASTEXITCODE -ne 0) { throw 'Could not create and link the issue branch.' }
$createdLinks = @(gh issue develop $issue --list --repo $repo 2>&1)
$branchSuffix = '(?:^|/)' + [regex]::Escape($branch) + '/?$'
if ($LASTEXITCODE -ne 0 -or
    -not ($createdLinks | Where-Object { "$_".Trim() -cmatch $branchSuffix })) {
    throw 'Created branch linkage not verified; stop.'
}
git fetch origin
if ($LASTEXITCODE -ne 0) { throw 'Could not fetch the issue branch.' }
git worktree add ('..\code-development-branches\' + $branch) $branch
if ($LASTEXITCODE -ne 0) { throw 'Could not create the issue workspace.' }
Set-Location '..\code-development-branches\issue-123-sse-reconnect' -ErrorAction Stop
git status --short --branch
# ...edit code and run checks...
git add -- 'path\to\reviewed-file'
git commit -m "fix(sse): reconnect after server restart"
# test-specialist independently signs off this exact commit before PR creation
git push -u origin HEAD                  # then open a PR targeting develop
```

After the independent sign-off, required CI and human review still apply. An authorized human—not auto-merge—decides whether to merge.

---

## 4. Branch names

Pattern: `issue-{number}-{short-description}` (lowercase; at most three words after the number)

| Work | Example |
|------|---------|
| Feature | `issue-123-vault-integration` |
| Documentation | `issue-25-git-workflow` |
| Maintenance | `issue-456-ci-cleanup` |

Top-level development branches start at the latest agreed `develop` commit, including hotfixes and maintenance work. Child-issue branches start at the latest parent feature branch.

Top-level development branches merge back to `develop` through PRs; child-issue branches merge back to their parent feature branch. `develop` is the long-lived integration branch, not the release branch. The configured `master` or `main` branch stays protected and receives release promotions through PRs. No urgent-fix exception changes the branch point or bypasses the release gates.

```mermaid
gitGraph LR: master
    commit id: "previous release"
    branch develop
    checkout develop
    commit id: "development"
    branch issue-12-sse
    checkout issue-12-sse
    commit id: "fix sse"
    checkout develop
    merge issue-12-sse id: "squash #12"
    branch issue-13-export
    checkout issue-13-export
    commit id: "export"
    checkout develop
    merge issue-13-export id: "squash #13"
    checkout master
    merge develop id: "approved release PR"
```

The diagram uses `master` as an example; use `main` when that is the configured release branch.

---

## 5. Features that depend on each other

**Situation:** Priya builds the data model (A). Sam builds the screen that uses it (B). Priya's PR is not merged yet. What does Sam do?

Choose by asking one question:

```mermaid
flowchart TD
    Q{Does B need A's real code to work?}
    Q -- No --> P[Separate branches, both from develop]
    Q -- Only the shape, like field names --> I[Agree contract, then work in parallel from develop]
    Q -- Yes --> S[Coordinate order; top-level branches start from develop]
```

### Option 1: independent
Do nothing special. Top-level branches start from `develop`; child-issue branches start from their latest parent feature branch.

### Option 2: contract first
Agree on the shape (for example, an event looks like `{ id, title, status }`). If a contract change is needed, implement and independently test it on a branch from `develop`, then merge its PR to `develop`. Other work still branches from `develop`; coordinate integration against the updated base.

### Option 3: dependent implementation
Top-level developers start from `develop`. Child issues may branch from the latest parent feature branch and must target that parent; dependent implementation is sequenced so its PR is opened only after integration evidence and any prerequisites are current.

```mermaid
flowchart LR
   develop((develop)) --> A["Priya's branch<br/>base: develop"]
   develop --> B["Sam's branch<br/>base: develop"]
   A --> C["PR 1: model<br/>independent test, then PR to develop"]
   C --> D["Sam updates from develop<br/>retests exact feature SHA"]
   D --> E["PR 2: screen<br/>base: develop"]
```

**Example:**

```powershell
# From the repository checkout, create each branch only if no branch is linked.
$repo = '<owner/repo>'
foreach ($issue in @(
    @{ Number = 21; Branch = 'issue-21-canvas-model' }
    @{ Number = 22; Branch = 'issue-22-canvas-ui' }
)) {
    $branch = $issue.Branch
    $linked = @(gh issue develop $issue.Number --list --repo $repo)
    if ($LASTEXITCODE -ne 0) { throw "Could not verify linkage for issue $($issue.Number)." }
    if ($linked.Count -ne 0) { throw "Issue $($issue.Number) already has a linked branch; inspect and reuse it." }
    gh issue develop $issue.Number --base develop --name $branch --repo $repo
    if ($LASTEXITCODE -ne 0) { throw "Could not create and link issue $($issue.Number) branch." }
    $createdLinks = @(gh issue develop $issue.Number --list --repo $repo 2>&1)
    $branchSuffix = '(?:^|/)' + [regex]::Escape($branch) + '/?$'
    if ($LASTEXITCODE -ne 0 -or
        -not ($createdLinks | Where-Object { "$_".Trim() -cmatch $branchSuffix })) {
        throw "Created linkage for issue $($issue.Number) not verified; stop."
    }
}
git fetch origin
if ($LASTEXITCODE -ne 0) { throw 'Could not fetch the issue branches.' }
git worktree add '..\code-development-branches\issue-21-canvas-model' issue-21-canvas-model
if ($LASTEXITCODE -ne 0) { throw 'Could not create issue 21 workspace.' }
git worktree add '..\code-development-branches\issue-22-canvas-ui' issue-22-canvas-ui
if ($LASTEXITCODE -ne 0) { throw 'Could not create issue 22 workspace.' }
# Each developer works in the matching workspace and verifies its branch/status.
# Wait for the prerequisite to reach develop; synchronize and retest before PR.
```

Top-level development PRs target `develop`. Child-issue PRs target the latest parent feature branch. Dependencies and integration evidence may be documented in the PR, but never silently change the required branch point or target.

---

## 6. Unfinished work: feature flags

A **feature flag** is an on/off switch. Merge half-built work with the switch **off**. Users see nothing.

**Example:** a flag read from an environment variable.

```js
const canvasExport = process.env.FEATURE_CANVAS_EXPORT === "1";
if (canvasExport) { /* new code runs only when switched on */ }
```

```mermaid
flowchart LR
    A[PR 1: skeleton, flag OFF] --> B[PR 2: logic, flag OFF]
    B --> C[PR 3: UI, flag OFF]
    C --> D[PR 4: turn flag ON]
    D --> E[Release]
    E --> F[PR 5: delete flag]
```

Why: changes join `develop` in small increments, so clashes stay tiny. Release promotions keep the configured release branch on reviewed, tested snapshots.

Rules:
- Default is **off**.
- Each flag has an owner and a removal date.
- Turning a flag on is its own PR, so it is easy to undo.

---

## 7. Working across timezones

**Goal:** no PR waits for someone to be awake.

```mermaid
sequenceDiagram
    participant A as Priya (India)
    participant GH as GitHub
    participant B as Lee (Europe)
    participant C as Sam (US)
    A->>GH: Feature SHA already independently tested; then PR + handoff note
    GH->>GH: Tests on 3 systems
    B->>GH: Human review at start of his day
    C->>GH: Reads review, answers or fixes; new SHA requires retest and sign-off
    A->>GH: Authorized human reviews and decides whether to merge
```

Team agreements:

| Agreement | Why |
|-----------|-----|
| Share a pre-PR handoff note through the agreed team channel; open the PR only after independent Tester sign-off on the exact feature SHA | Coordinate early without bypassing the test gate |
| Write **handoff notes** in the PR | The next person can continue without asking you |
| Reviewers give **all comments at once** | One round trip per day instead of five |
| Mark comments `blocking` or `nit` (small taste thing) | Nits do not stop the merge |
| First review within **1 working day** | People can plan |
| Keep auto-merge **off**; an authorized human makes each merge decision | Human review and merge authority remain explicit |
| Make decisions in PR comments, not private chat | Everyone can read the reason later |
| Review others' PRs **before** starting your own work | Unblocks them first |

**Example handoff note:**

> Done: API and tests. Next: wire the button in `administration.html`. Open question: should export include archived agents? Test: `npm run test:state`.

---

## 8. Conflicts: what can go wrong, and what to do

| Problem | Simple meaning | Prevent it | Fix it |
|---------|---------------|------------|--------|
| **Text conflict** | Two people edited the same lines | Short branches; synchronize the correct source regularly | Resolve on the source issue branch; retest and push the new head |
| **Hidden conflict** | Both PRs pass alone but break together | **Merge queue** tests them combined | Resolve on the source branch and retest |
| **Rename vs edit** | One renames a file while another edits it | Do renames in their own PR and merge quickly | Resolve on the source branch and retest |
| **`package-lock.json`** | Generated file clashes | Change dependencies in separate PRs | Take the target branch's file, run `npm install --package-lock-only` |
| **Hot file** | Many people edit the same big file (e.g. `agent-command-server.mjs`) | Small PRs. Split big files over time. | The smaller PR merges first |
| **Version clash** | Everyone edits the version number | Coordinate release metadata as part of the candidate on `develop`, before sign-off | Any change after sign-off requires full revalidation and both exact-SHA approvals |
| **Two people, same task** | Duplicate work | Assign the issue first. Coordinate before opening a PR | Join the existing work through coordination; do not branch from its branch |
| **Broken `develop` or release branch** | A bad change got in | Required checks and PRs; protect both branches | **Revert through a PR first**, then fix |
| **Overwritten work** | Someone force-pushed over yours | Never force-push or rewrite history; one owner per branch | Preserve remaining work and investigate with `git reflog` |
| **Leaked secret** | Password or key committed | Secret scanning (see settings) | **Rotate the secret right away**, then clean history |

**Example: undo a bad merge**

```powershell
# For a correction, start a development branch from develop, restore the
# intended behavior there, test and get independent exact-SHA sign-off,
# then open a PR to develop. Create/link the approved issue branch and
# external workspace as in section 3; a release uses section 10's gates.
# ...restore the intended behavior, test, sign off, then PR to develop...
```

Do not create a development/revert branch from the configured release branch to bypass the branch-point or release policy.

### What the merge queue does

```mermaid
flowchart LR
    P1[PR 21] --> Q[Queue]
    P2[PR 22] --> Q
    P3[PR 23] --> Q
    Q --> T1["Test develop + 21"]
    T1 --> T2["Test develop + 21 + 22"]
    T2 --> T3["Test develop + 21 + 22 + 23"]
    T3 --> M[develop stays green]
```

Use the merge queue for PRs into `develop` where available. Protect the configured release branch separately and require release PR checks, required approvals, and an authorized human merge. A queue or green CI does not replace the explicit Tester and Platform Manager sign-offs required before opening a release PR.

---

## 9. Commit and PR titles

Format: `type(area): short summary`

```
feat(canvas): add export to JSON
fix(sse): reconnect after server restart
docs: add git strategy
feat(api)!: rename event field        <- "!" means breaking change
```

The title communicates change type; it does not decide the release version. Confirm this repository's versioning convention when preparing a release. Do not infer or invent a version.

| Title type | Version change | Example |
|-----------|---------------|---------|
| `!` (breaking) | Use the confirmed repository convention | Illustrative title syntax only |
| `feat` | Use the confirmed repository convention | Illustrative title syntax only |
| `fix`, `docs`, others | Use the confirmed repository convention | Illustrative title syntax only |

Squash merge uses the PR title as the commit message, keeping both `develop` and the configured release branch histories readable. A PR title does not determine a version; confirm repository version and tag conventions for each release.

---

## 10. Releasing

```mermaid
flowchart TD
    A[Complete release candidate on develop] --> B[Run full smoke on exact candidate SHA]
    B --> C[Independent Tester signs off exact SHA]
    C --> D[Platform Manager explicitly signs off same SHA]
    D --> E[Open release PR: develop to configured release branch]
    E --> F[Required CI and human review]
    F --> G[Authorized human merges PR]
    G --> H[Verify merged release commit on configured release branch]
    H --> I[Create a new, unused tag at that exact commit]
    I --> J[Publish GitHub Release with notes bound to that tag]
```

- Resolve the release branch from the repository's GitHub `default_branch` setting and verify it is exactly `master` or `main`. If it is unavailable or has another value, stop and ask the repository owner; do not change the setting.
- Finish all candidate changes—including any approved release metadata—on `develop` before sign-off. Run the **full smoke test** on the exact release-candidate SHA; obtain explicit independent Tester and Platform Manager sign-off for that same SHA before opening a release PR from `develop` to the configured release branch.
- Any candidate commit or content change—including a release PR head that no longer matches the approved candidate SHA—invalidates both sign-offs and the smoke result. Repeat full smoke and obtain both approvals on the new exact SHA before opening or proceeding with the release PR.
- The release PR targets the protected configured branch. Resolve conflicts without silently changing approved candidate content. Require its configured CI and human review; an authorized human retains the merge decision. No auto-merge.
- Verify the PR actually merged and identify the resulting release commit on the configured branch. Create a **new, previously unused tag** at that verified commit; never overwrite, move, or delete a published tag.
- Publish the GitHub Release using release notes bound to that tag. Confirm the repository's version, tag, and release-note conventions at execution time; do not invent a version or tag format.

### After-merge release checklist

- [ ] Verify the release PR merged and identify the resulting release commit on the configured release branch.
- [ ] Confirm the repository's established release version and tag convention; create a new, unused tag at that exact commit.
- [ ] Publish the GitHub Release with release notes bound to that tag.

### Hotfixes and maintenance fixes

Every hotfix, including one for a currently released or older version, starts from `develop` and is submitted by PR to `develop`. Do not branch from the configured release branch or a release tag, merge a hotfix directly to the release branch, or cherry-pick around the release gate. Test and independently sign off the exact feature SHA before its PR; promote a release containing it only through the full smoke, exact-SHA Tester and Platform Manager approval, release PR, verified merge, and new-tag process above. If the fix cannot be safely integrated on `develop`, stop and obtain an explicit policy decision rather than inventing a branch-point exception.

---

## 11. GitHub settings to turn on

Go to **Settings -> Rules -> Rulesets -> New branch ruleset**. Protect `develop` and the configured release branch (`master` or `main`). Do not change repository settings as part of an issue implementation unless separately authorized.

| Setting | Configured release branch | `develop` |
|---------|---------------------------|-----------|
| Restrict deletions | On | On |
| Block force pushes | On | On |
| Require a pull request | On, **1 approval** | On, **1 approval** |
| Dismiss stale approvals on new commits | On | On |
| Require review from Code Owners | On | On |
| Require conversation resolution | On | On |
| Require status checks | All required CI checks for every PR target; verify exact check names from the current workflow | All required CI checks for every PR target; verify exact check names from the current workflow |
| Require merge queue | On, method **Squash**, if available | On, method **Squash**, if available |
| Require linear history | On | On |
| Allowed merge methods | **Squash only** | **Squash only** |

The configured release branch is protected. Restrict release PR merges to designated release owners. Top-level feature, fix, hotfix, and maintenance PRs target `develop`; child-issue PRs target their parent feature branch. Only an approved release promotion targets the configured branch. Require human review and merge authority. An authorized human must explicitly enqueue a PR as the merge decision; neither CI nor an unattended queue may merge on its own.

Other settings:

| Where | Setting | Value |
|-------|---------|-------|
| Settings -> General -> Pull Requests | Allow auto-merge | Off |
| Settings -> General -> Pull Requests | Automatically delete head branches | Off |
| Settings -> General -> Pull Requests | Default commit message | Pull request title |
| Settings -> Rules -> New tag ruleset | Protect the repository's confirmed release-tag pattern; restrict creation to authorized release owners | Never overwrite an existing tag |
| Settings -> Advanced Security | Secret scanning + push protection | On (blocks leaked keys) |
| Settings -> Advanced Security | Dependabot alerts and security updates | On |
| Settings -> Actions -> General | Workflow permissions | Read-only by default (the release workflow already asks for `contents: write` itself) |

If a merge queue is not available on your plan, use "Require branches to be up to date before merging" and synchronize the appropriate source without rewriting history. Retest any changed head. CI must run for all PRs, including child PRs targeting parent feature branches and release PRs targeting either permitted release branch. These settings do not replace exact-SHA independent sign-offs or the authorized human merge decision.

---

## 12. Files to add to the repo

```
.github/
  workflows/
    release.yml            (already exists)
    ci.yml                 (existing: run tests on every PR target)
    pr-title.yml           (add: checks PR title format)
  CODEOWNERS               (add)
  pull_request_template.md (add)
  dependabot.yml           (add, optional)
.editorconfig              (add)
GIT_STRATEGY.md            (this file)
```

### `.github/workflows/ci.yml`

The required check names must match the checks configured in branch rules. Verify their current names from the workflow instead of assuming example names. `merge_group` is needed so the merge queue can run tests.

```yaml
name: ci
on:
  pull_request:
  merge_group:
permissions:
  contents: read
jobs:
  test:
    strategy:
      matrix:
        os: [ubuntu-latest, macos-latest, windows-latest]
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 22
      - run: npm run test:state
      - run: npm run test:server
```

### `.github/workflows/pr-title.yml`

```yaml
name: pr-title
on:
  pull_request:
    types: [opened, edited, synchronize, reopened]
permissions:
  pull-requests: read
jobs:
  pr-title:
    runs-on: ubuntu-latest
    steps:
      - uses: amannn/action-semantic-pull-request@v5
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

Check that the action's version tag is current before using it.

### `.github/CODEOWNERS`

Replace the names with real GitHub users or teams. Use teams so a reviewer in any timezone can answer.

```
*                          @ashvants
/.github/workflows/        @ashvants
/agent-command-server.mjs  @ashvants
/*.html                    @ashvants
/.github/agents/           @ashvants
/Brain/                    @ashvants
```

### `.github/pull_request_template.md`

```md
## What and why

## Depends on
<!-- #number, or "none" -->

## How to test
<!-- Include the tested feature SHA and independent Tester sign-off before opening this PR. -->

## Feature flag
<!-- flag name and default, or "none" -->

## Handoff notes
<!-- what is done, what is next, open questions for the next timezone -->

## Feature PR gate (feature/fix/hotfix/maintenance PRs only)
- [ ] Tests added or updated
- [ ] Independent Tester signed off the exact feature SHA before this PR was opened
- [ ] No new head commit since sign-off (or the new exact SHA was retested and signed off)
- [ ] Docs updated if users will notice the change
- [ ] PR title follows `type(area): summary`

## Release PR gate (release PRs only)
- [ ] Source is the exact approved candidate SHA on `develop`: `<SHA>`
- [ ] Full smoke passed on that exact SHA
- [ ] Independent Tester explicitly signed off that exact SHA
- [ ] Platform Manager explicitly signed off that exact SHA
- [ ] Candidate has not changed since those approvals; if it has, repeat smoke and both sign-offs
- [ ] Release notes and any release metadata follow the conventions confirmed for this repository
```

### `.github/dependabot.yml` (optional)

Keeps GitHub Actions versions current, which avoids the Node deprecation warnings we saw earlier.

```yaml
version: 2
updates:
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly
  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly
```

### `.editorconfig`

Stops whitespace and line-ending changes that cause fake conflicts, especially between Windows and Mac/Linux.

```ini
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
indent_style = space
indent_size = 2
trim_trailing_whitespace = true

[*.cmd]
end_of_line = crlf
```

Also consider a `.gitattributes` with `* text=auto eol=lf` and `*.cmd text eol=crlf`.

---

## 13. Setup order

1. If bootstrapping the repository, create `develop` from the current configured release-branch commit and push it, if it does not already exist. This is initial branch setup; all subsequent top-level development branches start from `develop`, while child-issue branches start from the latest parent feature branch.
2. Add the files from section 12 on a branch from `develop`; test it and obtain independent Tester sign-off on its exact SHA before opening a PR to `develop`.
3. After checks run and appear in GitHub, create the protected configured release-branch and `develop` rulesets (section 11).
4. Create a tag ruleset for the release-tag pattern confirmed for this repository.
5. Keep auto-merge off; keep automatic branch deletion off and require explicit merge/cleanup authorization; configure secret scanning.
6. Tell the team to run the config below.

```sh
git config --global pull.ff only            # never create surprise merge commits
git config --global rerere.enabled true     # remember how you fixed a conflict
git config --global push.autoSetupRemote true
```

`rerere` can help when a branch repeatedly encounters the same conflict during updates from `develop`.

---

## 14. Why this strategy

| Option | Good | Bad for us | Result |
|--------|------|-----------|--------|
| **Git Flow** (`develop`, `release/*`) | Familiar | Formal release branches can add overhead and conflict with this branch-point policy | Do not use release branches here |
| **GitHub Flow** (branch, PR, merge) | Simple | Does not provide a dedicated shared integration branch | Use its short-lived PR branches |
| **GitLab Flow** (environment branches) | Good with staging servers | We have no staging servers; a release is a tag | No |
| **Develop promotion + short branches + flags + merge queue** | Shared development, protected release branch, quick feedback | Needs CI and two branch rulesets | **Chosen** |

Reasons in plain words:

1. **Old branches clash more.** A week apart means big clashes that need both people online. Daily merges make clashes small enough for one person to fix.
2. **Waiting costs more than typing.** A question across 10 timezone hours costs a day. Small PRs and handoff notes reduce waits without bypassing review or human merge authority.
3. **Dependencies should not block people.** Agree interfaces early; top-level work branches from `develop`, while child issues branch from and integrate into their parent feature branch.
4. **Passing alone is not passing together.** The merge queue tests the real combined result.
5. **Clear branch roles.** `develop` integrates ongoing work; the configured protected release branch holds approved, releasable snapshots.
6. **Easy undo.** Squash and linear history make a revert one command.
7. **Small process for a small project.** We add only what a distributed team needs.

### Risks

| Risk | What we do |
|------|-----------|
| Old flags pile up | Owner and removal date per flag |
| Dependencies block work | Agree contracts early; use the correct top-level or child source and sequence dependent PRs |
| Reviewers become a bottleneck | Use team owners; 1 approval; nits do not block |
| CI gets slow | Run fast tests on PRs; run the Playwright browser tests nightly or in the queue |
| No merge queue on the plan | Require up-to-date branches instead |

---

## 15. Cheat sheet

```powershell
# Start approved top-level feature, fix, or hotfix work as in section 3:
# create/link the issue branch from develop and enter its external workspace.
# For a child, create/link from the latest parent and target that parent.
git status --short --branch

# stay current (do this daily)
git fetch origin
git status --short --branch
# synchronize origin/develop for a top-level branch, or origin/<parent> for a child;
# preserve user work and do not rewrite history

# independently test and get sign-off on this exact feature SHA before opening a PR
git push -u origin HEAD          # then open a PR targeting develop

# release
# full smoke + explicit Tester and Platform Manager sign-off on exact develop SHA
# then open a PR from develop to the configured master or main branch;
# authorized human merges after required checks

# hotfix: same develop branch point, external workspace, and feature-PR gates
# independently test/sign off, then PR to develop; no direct release-branch hotfix

# after the release PR is verified merged
# create a new tag using the confirmed convention at the verified release commit
# publish the GitHub Release with notes bound to that tag
```
