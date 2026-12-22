# Issue specification template

Save as `Brain\wiki\workflows\issues\<issue-slug>.md` after final research approval. Include wiki metadata/MOC linkage; do not include secrets or personal information. This file becomes the `gh issue create --body-file` input.

## Title, type and labels

- Title:
- Type:
- Verified existing labels:
- Request ID / run record / research revision / final approval evidence:
- Exact requestId / taskId strings, accountable coordinator and assigned owners; actual invocation and same-ID acknowledgments/results:

## Summary and background

Goal, current behavior/evidence, user need, in-scope and out-of-scope:

## Acceptance criteria

- [ ] AC-01: Observable outcome with measurable threshold/output and negative cases.
- [ ] AC-02: Compatibility/regression expectation.
- [ ] AC-03: Required documentation and validation.

Replace examples with task-specific criteria; do not treat generic boilerplate as approval.

## Technical approach

Approved design, affected paths/owners, dependency changes/alternatives, migration and error handling:

## Test plan

| Criterion | Unit/integration/browser/smoke/regression checks | Real command/steps | Expected evidence |
| --- | --- | --- | --- |

Applicable lint/type/build/CI checks and justified unavailable/not-applicable checks:

## Branch and review plan

- Repository:
- Source branch: `develop` for a top-level issue, or latest parent feature branch for a child; actual branch point SHA:
- Feature branch proposal: `issue-<issue-number>-<short-description>` (preserve the explicit legacy Issue #8 exception in the branch policy):
- Feature PR target: `develop` for a top-level issue, or the parent feature branch for a child, after independent exact-head Tester sign-off:
- Absolute dedicated workspace / native issue Development link verification:
- Actual issue/branch/PR links (pending until created):
- Required reviewer approvals and CI checks:
- Explicit publication, merge, closure and cleanup authorization:
- Business/customization approval and operational research approval evidence (separate from publication/merge authority):
- For release scope: resolve production branch from GitHub `default_branch` (`master` or `main` only); PR `develop` -> resolved branch; exact candidate SHA, full smoke PASS and explicit Test Specialist AND Platform Manager sign-offs before PR; verified production-branch merge SHA; approved new tag/target SHA; release URL and release notes after separately authorized merge/publication:

## Risks, dependencies and rollback

Risk/mitigation, security/access/production boundaries, blockers, rollback steps and owner:

## Documentation and follow-up

README/API/architecture/changelog/wiki updates, linked research/decision records, UI screenshot artifacts where relevant, and deferred items needing separate approval:
