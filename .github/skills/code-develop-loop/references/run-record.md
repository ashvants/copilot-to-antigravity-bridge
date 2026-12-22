# Code Develop Loop run record template

Copy into `Brain\wiki\workflows\loops\<run-slug>.md`. Replace placeholders with actual evidence or `pending`/`blocked`/`not applicable` plus reason. Never invent identifiers. Add source/related wiki metadata and link from the workflow MOC.

## Identity and intake

- Request ID / run slug / coordinator:
- Original goal / scope / exclusions:
- Success criteria / constraints / risks / definition of done:
- Repository / sourceBranch / source SHA / featureBranch / prTargetBranch:
- Branch policy: top-level source and PR base=`develop`; child source and PR base=latest parent feature branch; resolve production release branch from GitHub `default_branch` (`master` or `main` only); release PR head=`develop`, base=resolved branch.
- Issue number/title / absolute issue workspace / iteration-start `git status --short --branch` / native Development link verification:
- User-owned dirty files / isolation plan:
- Authorized operations (design, issue, branch, implementation, commit, push, PR, merge, close, deletion):
- Required approvals / CI names / merge strategy / rollback:

## Research

| Claim/current behavior | Evidence path/lines or source/date | Verified / assumption / limitation |
| --- | --- | --- |

Approach, alternatives/rejections, expected files/dependencies, test/docs plan, risks/mitigations, open questions:

## Decision history

| Date / actual reviewer | Research revision | Decision | Scope / rationale / required changes | Final approval evidence |
| --- | --- | --- | --- | --- |

Allowed: `APPROVED`, `APPROVED WITH CHANGES`, `DECLINED`, `NEEDS MORE RESEARCH`. An amended proposal needs final approval; record supersession, not silent overwrites.

## Assignments and stage history

| Stage / taskId | Actual owner | Inputs / editable paths | Invocation and same-ID acknowledgment | Returned output / validation | State / blocker / next owner |
| --- | --- | --- | --- | --- | --- |

Cover intake, research, approval, specification, duplicates/issue, branch, implementation, local checks, selective commit/push, independent testing, PR, merge/closure. Record skipped/not-authorized future stages explicitly.
Keep exact requestId/taskId strings across each actual invocation, acknowledgment and result. A message or API receipt is not an invocation or acceptance. Record prompt before lifecycle updates, heartbeats for long work and a truthful terminal status; put verdicts and approval decisions in message content, not status. Record reporting failures rather than claiming persistence.

## GitHub and implementation evidence

- Specification path / MOC link:
- Duplicate queries/results / reuse decision / labels:
- Actual issue URL/number / branch point / native linkage evidence or limitation:
- Approved changed files / local commands/output / commit SHA / remote-head verification:
- Actual PR URL/base/head / UI artifact references / rollback:

## Acceptance and CI

| Criterion/check | Expected | Actual result | Command/steps / sanitized artifact | Exact tested SHA |
| --- | --- | --- | --- | --- |

- Tester verdict: `TESTING PASSED` / `TESTING FAILED` / `BLOCKED`.
- Actual tester / environment / timestamp / defects and retests:
- Current remote head / SHA match / invalidated earlier sign-off:
- Required CI checks, actual status, run links and head SHA:
- Required review approvals / human merge authorization:

## Closure

- Verified merge state/SHA/date (or blocked reason):
- Documentation complete / actual linked pages / remote persistence:
- Issue state/closure authority and evidence:
- Exact branch cleanup authority/result:
- Deferred-work duplicate search, authorization and actual links:
- Outcome for authorized scope / unresolved risks / next owner:

## Release promotion (separate from feature integration)

- Exact `develop` release candidate SHA / full smoke commands, result and evidence:
- Test Specialist explicit release sign-off / SHA / date:
- Platform Manager explicit readiness sign-off / same SHA / date:
- Resolved production branch / evidence / allowed value:
- Release PR `develop` -> resolved production branch / verified head / reviews / CI / merge authority:
- Verified production-branch release merge SHA / post-integration validation:
- Approved version and new tag / tag target SHA / remote verification:
- Release URL / matching tag / release notes / publication verification:
- Changed candidate invalidation and renewed testing/sign-offs (or not applicable):
- Untested, unauthorized or blocked release gates (never mark completed):
