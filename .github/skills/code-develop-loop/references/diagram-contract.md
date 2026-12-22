# Diagram execution contract

Source: `maps\code develop loop.drawio`. Preserve the supplied diagram. Cell IDs below
omit the common `uRy77rORfjM8If0RSpLB-` prefix. Number badges are decorative and
repeat; they are not stage identifiers.

## Node mapping

| Cell | Required behavior | Owner / evidence |
| --- | --- | --- |
| 3 | Receive goal/request | Platform Manager; original scope |
| 8 | Coordinate | Platform Manager; one parent request ID |
| 10 | Define need, success, budget, safety, constraints | Intake and operation authorization |
| 13, 14 | Consult Brain and investigate alternatives | Research Analyst; bounded sourced report |
| 19 | Review/discuss research | Platform Manager; dated decision and revision |
| 27 | Refine declined research | Coordinator -> Research Analyst; revised report back to 19 |
| 24, 42 | Document approved research, issue details and discussions | Documentation Analyst; linked specification/run |
| 45 | Assign implementation | Developer; actual invocation and matching acknowledgment |
| 50 | Search duplicates and create/reuse authorized GitHub issue | Actual issue URL, labels and specification |
| 54 | Create feature branch from agreed source | Source SHA, feature branch, separate PR target |
| 58 | Implement approved issue | Changes, local checks, evidence |
| 61 | Stage reviewed changes | Specific approved paths, not unrelated dirty work |
| 63 | Commit | Actual SHA and inspected commit diff |
| 64 | Push if authorized | Verify remote head equals committed SHA |
| 73, 72 | Independent tests, smoke, validation, sign-off | Test Specialist; exact SHA and explicit verdict |
| 77 | Ongoing discussion/follow-up | Actual messages, acknowledgments, results and heartbeats |
| 80 | PR review and separately authorized merge | Exact tested head, CI/reviews, target approval, verified outcome |

## All 24 directed edges

| Edge | Cells | Execution rule |
| --- | --- | --- |
| 1 | 3 -> 8 | Coordinator accepts the goal |
| 6 | 8 -> 10 | Capture intake before research |
| 7 | 8 -> 77 | Coordinator publishes real progress |
| 4 | 10 -> 13 | Invoke bounded research |
| 11 | 13 -> 14 | Analyst investigates |
| 20 | 14 -> 19 | Return findings for review |
| 15 | 19 -> 24 | Only approved findings become specification |
| 17 | 19 -> 27 | Declined findings do not advance |
| 25 | 27 -> 8 | Return refinement to coordinator for another research assignment |
| 22 | 24 -> 42 | Persist approved details |
| 40 | 42 -> 45 | Assign approved specification to Developer |
| 43 | 45 -> 50 | Create/reuse issue only with publication authority |
| 48 | 50 -> 54 | Record real issue before issue-numbered branch |
| 53 | 54 -> 58 | Implement in isolated approved branch |
| 55 | 58 -> 61 | Stage after local checks |
| 56 | 58 -> 73 | Notify Tester that work is ready; notification alone is not invocation or sign-off |
| 60 | 61 -> 63 | Inspect staged scope, then commit |
| 62 | 63 -> 64 | Push only with authorization |
| 74 | 73 -> 72 | Tester validates stable exact revision |
| 68 | 72 -> 58 | Failed tests return to Developer; retest every new commit |
| 70 | 72 -> 80 | Passing tests allow authorized PR review, not automatic merge |
| 78 | 45 -> 77 | Developer returns progress and result |
| 79 | 73 -> 77 | Tester returns evidence and verdict |
| 75 | 77 -> 24 | Documentation Analyst records changes and final outcome |

## Literal-diagram conflicts: do not silently claim equivalence

- Cell 61 says `git add .`. Preserve its staging step but use selective staging;
  on a dirty tree, blanket staging would publish unrelated work.
- Cells 55/56 fork testing and publication. Test planning may overlap, but final
  acceptance must identify an immutable commit. Any new commit requires retesting.
- Cell 54 calls the new feature branch "target". Store `sourceBranch`,
  `featureBranch`, and `prTargetBranch` separately.
- Cell 80's release target is resolved under Issue #25 from GitHub
  `default_branch`, constrained to `master` or `main`; record the observed value
  and fail closed if it is unavailable or outside that set. Top-level feature
  PRs target `develop`; child-issue PRs target their latest parent feature
  branch. A separate release PR promotes `develop` to the resolved production
  branch only after full smoke PASS and explicit Tester and Platform Manager
  sign-offs at the same candidate SHA. Verified authorized merge is followed by
  a new tag at the verified production-branch release commit and a release with
  notes. Preserve source/diagram conflicts and provenance; do not describe prior
  `main` or `master` guidance as superseded without an approved dated amendment.
- A local-only test exercises research, approval, documentation, implementation,
  staging, commit, independent local acceptance, and follow-up. Issue, push, PR,
  and merge remain **not authorized / not tested**, not completed.

Use this mapping as an evidence checklist. A mocked test proves a contract, not
that an actual role ran, that GitHub accepted a write, or that the whole diagram
completed. Do not repair unrelated application conflicts merely to turn smoke
results green.

An event message is not invocation or acknowledgment: use the supported
invocation mechanism and record the actual same-requestId/taskId acknowledgment
and return. Publish prompt before lifecycle updates and heartbeat during long
work. Independent acceptance applies to the exact tested SHA; a new commit
invalidates it. Research approval, business/customization approval, publication,
merge and cleanup are separate gates, not consequences of a diagram edge.
