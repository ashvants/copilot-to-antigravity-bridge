---
title: "Code Develop Loop repair specification"
type: issue-specification
source_paths:
  - "code develop loop.drawio"
  - "GIT_STRATEGY.md"
  - ".github/instructions/branch-release-policy.instructions.md"
  - ".github/skills/code-develop-loop/SKILL.md"
  - ".github/instructions/agent-fleet.instructions.md"
  - "Brain/wiki/workflows/Fleet Coordination.md"
  - "User-provided Platform Manager research decision, 2026-10-18 (no separate brief file supplied)"
related:
  - "[[Workflows]]"
  - "[[workflows/loops/code-develop-loop-repair-20261018|Code Develop Loop repair run - 2026-10-18]]"
  - "[[Branch and Release Policy Decision - 2026-10-19]]"
status: approved
created: 2026-10-18
updated: 2026-10-19
---

# Code Develop Loop repair

## Title, type and labels

- **Title:** Repair Code Develop Loop role routing, lifecycle reporting and diagram-aligned safeguards.
- **Type:** Workflow/agent instruction repair with an authorized local README-only test commit.
- **Labels:** Existing GitHub labels were not inspected. No issue publication is authorized.
- **Request ID / task ID:** `0d9a76bc-7e0c-4e74-b31a-82f09f3aea45` / `loop-repair-spec`; final persistence task `persist-final-retest`, assigned by Platform Manager.
- **Run record:** [[workflows/loops/code-develop-loop-repair-20261018|Code Develop Loop repair run - 2026-10-18]].
- **Research/approval:** Platform Manager's final `APPROVED` decision dated 2026-10-18, supplied in the assigning request. The supplied brief reports 20 workflow nodes and 24 edges, conflicting role markers and lifecycle vocabulary, unsafe JSON transport, diagram-vs-policy branch/merge conflict, and unsafe `git add .`. No separate brief file or revision identifier was supplied; the diagram itself was not re-read for this specification.

## Summary and background

Repair the loop workflow to match the supplied approved diagram research while preserving safeguards and actual repository policy. The supplied brief identifies inconsistent role markers and statuses, error-suppressing/unsafe JSON transport, diagram parallel-testing vs exact-SHA acceptance, diagram master merge vs policy develop, and unsafe blanket staging.

At the time this specification was written on 2026-10-18, the then-current repository strategy was read as: feature/fix work starts from and targets `develop`; `main` is protected for release promotion/hotfix PRs (`GIT_STRATEGY.md`, lines 3-5, 25-31, 79, 348). The Code Develop Loop skill separately required actual source, feature and PR-target fields and a post-testing PR gate. This historical develop/main interpretation and the unresolved diagram-master conflict are superseded for current guidance by the approved 2026-10-19 policy recorded below; the evidence of what was read on 2026-10-18 is retained.

**In scope:** repair relevant loop-agent and shared instruction paths; use a documented node-and-edge reference to the unchanged diagram; serialize PowerShell reporting objects with `ConvertTo-Json` and `Invoke-RestMethod`; validate canonical event IDs and lowercase lifecycle vocabulary without suppressing errors; permit local exact-SHA acceptance without forcing a push; run isolated local README-only test commit.

**Out of scope:** changing the raw diagram; GitHub issue creation, push, PR, merge, closure or branch deletion; broad unrelated agent/application repairs; treating local-only test acceptance as full diagram completion.

## Acceptance criteria

- [ ] **AC-01 — Reporting helper (47 focused checks PASS; criterion-level mapping incomplete):** PowerShell reporting helper constructs native hashtable payloads, serializes them with `ConvertTo-Json`, and sends them with `Invoke-RestMethod`. It validates canonical event IDs and the accepted lowercase lifecycle vocabulary before reporting. HTTP, serialization, validation and transport errors remain visible; no catch/suppression converts failure into success. Test Specialist ran `& .github/skills/code-develop-loop/scripts/Test-LoopReport.ps1`: 47 PASS, no network writes. Individual assertion output is not in the return, so full criterion traceability is not independently recorded here.
- [ ] **AC-02 — Workflow alignment (partial evidence):** Reconcile the registered loop-agent instructions and applicable shared instructions so roles, owners, handoffs and lifecycle statuses agree. Add a node-and-edge reference covering all 20 reported nodes and 24 reported edges, with traceable links to the unchanged `code develop loop.drawio`. Record node/edge mapping gaps rather than implying coverage. Test Specialist reports the mapping matches 20 nodes/24 edges; no full role/handoff execution evidence is claimed.
- [ ] **AC-03 — Safeguards and policy (2026-10-18 checkpoint; branch-policy portion superseded 2026-10-19; other criteria partial):** Replace unsafe blanket `git add .` guidance with selective staging; retain separate source/feature/PR-target fields; the original Test Specialist report left master-vs-develop/main unresolved; preserve dirty user work; distinguish parallel execution from exact-tested-SHA acceptance; permit a local-only exact-SHA result without a forced push; keep issue, push, PR, merge, closure and branch deletion behind separate authorization gates. The branch-policy uncertainty is superseded by the decision below; other AC-03 implementation/validation criteria are not thereby marked complete.
- [x] **AC-04 — Isolated test commit (LOCAL-ONLY exact-commit acceptance PASS):** Developer reports exact phrase `testing loop write me code develop` as the only changed file in an isolated local test commit, with original root branch/index/README fingerprints preserved. Test Specialist's final actual `doc-wiki-001-retest` return independently accepts SHA `488375b8a998b8f8374b3258d0d9eb0f56156e31`, parent `0b7f24cf6b94d09df29e1c619a941a0dc7b79623` on `develop`, branch `docs/loop-test-20261018`, clean local worktree and README only +1/-0 with the exact phrase. This is actual local-only acceptance, not merely content pending; no push is required for this mode. It is not pushed-SHA, CI, PR, merge, full smoke or full diagram acceptance.
- [ ] **AC-05 — Negative and workflow tests (focused checks PASS; full smoke BLOCKED):** Test Specialist ran `node --test command-center-state.test.mjs agent-command-server.test.mjs`: 11/11 PASS using temporary profiles/events. Health (8 agents), root and `/api/state` returned HTTP 200; lifecycle values were exercised/restored; malformed JSON, invalid `running` and unknown agent were rejected HTTP 400; SSE snapshot/event returned HTTP 200 `text/event-stream`, with snapshot and helper heartbeat visible in Playwright. Full smoke remains BLOCKED: root `package.json` has three pre-existing conflict markers and JSON parse fails at line 12, preventing `npm`; UI state-filter selection/colors, connector-stop semantics, restart persistence and all required fleet edges remain untested; full diagram GitHub steps are NOT AUTHORIZED/NOT TESTED. No complete pass is claimed.
- [ ] **AC-06 — Honest scope and documentation (text checks PASS; parse gate BLOCKED):** Run/spec reconciled to final supplied evidence and live same-request events. Test Specialist's actual narrow retest confirms DOC-WIKI-001 markers/date/both-list retention/wikilinks PASS across the four requested pages. Frontmatter parsing remains BLOCKED because no existing YAML parser is available; no installs. LOCAL-ONLY exact-commit acceptance is PASS; full smoke/full diagram and parent user outcome remain BLOCKED. GitHub publication, pushed-SHA and PR/merge acceptance are not claimed.

## Technical approach

- Follow the supplied approved Platform Manager decision. Identify the actual registered loop-agent file before editing; do not guess its path. Reconcile it with `.github/skills/code-develop-loop/SKILL.md`, `.github/instructions/agent-fleet.instructions.md`, and applicable shared prompt/instruction files.
- Preserve `code develop loop.drawio` unchanged. Create a traceable node/edge reference in the appropriate workflow documentation and verify all 20 supplied nodes and 24 supplied edges; escalate any unavailable mapping rather than inventing it.
- Use PowerShell hashtables -> `ConvertTo-Json` -> `Invoke-RestMethod`, validate canonical IDs/statuses, and propagate failures.
- Perform the README test in an isolated local worktree/branch so existing workspace edits are neither staged nor changed. Stage only README. Capture before/after original-workspace state and exact commit SHA. No push or cleanup/deletion.
- No dependency or schema migration is approved. Avoid unrelated source edits.

## Test plan

| Criterion | Checks | Expected evidence |
| --- | --- | --- |
| AC-01 | PowerShell helper tests with valid payload, malformed data, invalid ID/status, HTTP error and unavailable endpoint | Valid JSON request succeeds; each invalid/error case returns a visible failure and non-success result |
| AC-02/03 | Review node/edge reference against supplied 20-node/24-edge brief; inspect role/status consistency, selective staging and branch/authorization text | Complete reference or explicit gaps; no `master` feature merge, blanket staging, forced push, or conflated authorization gate |
| AC-04 | Isolated local README-only commit; inspect commit changed paths and exact tested SHA; compare original workspace before/after | Exact phrase present; only README in commit; original dirty edits unchanged; no remote update |
| AC-05 | Full node/edge workflow smoke matrix, including negative cases, same-ID handoffs, actual returns and terminal lifecycle | Per-case evidence and truthful pass/fail/blocked state; incomplete coverage remains blocked |
| AC-06 | Documentation and MOC review; coordinator evidence reconciliation | Updated linked pages and partial/full scope stated accurately |

Implementation commands and actual returns are recorded below and in the linked run. The final narrow Test Specialist return establishes **LOCAL-ONLY exact-commit acceptance PASS**. The full matrix/full diagram and formal full-mode acceptance remain **BLOCKED**; the local verdict does not certify broader dirty implementation changes.

## Evidence update — 2026-10-18

Live command-center events confirm Developer task `readme-local-commit` result `d5144317-8fe9-484d-8ee0-67648c8d8563` and completed lifecycle `6ebc6715-1c82-4b17-a69f-2b60b013a575`; Test Specialist task `loop-independent-acceptance` returned message `0b562eff-d7fc-4a0f-b3dd-8edfe7b7cb9b` and completed lifecycle `5700391e-2dda-4718-a454-f509dc5d8177`. The exact SHA and README-only diff are independently verified. Focused commands/results and the BLOCKED scope are detailed in the linked run record. These are attributed returns, not Documentation Analyst re-execution; the test artifact paths are not separately supplied.

Final narrow retest `doc-wiki-001-retest` returned message `f7debff2-267c-4104-b992-20c2d094b198`: **LOCAL-ONLY exact-commit acceptance PASS** at the SHA/branch above; DOC-WIKI-001 textual marker/date/both-list retention/link checks PASS; frontmatter parse **BLOCKED** because existing YAML parsing capability is unavailable. No install or full test rerun. Its actual terminal lifecycle was `stale`, event `b8b68609-00ee-40d5-b909-fd399eab83d6`; this is separate from acceptance verdicts.

Full-smoke/full-diagram status is **BLOCKED**, not PASS: three pre-existing root `package.json` conflict markers cause JSON parsing to fail at line 12, preventing `npm`; UI/filter/color/connector semantics, restart persistence, all required fleet communication edges and the full ordered matrix remain incomplete; issue/push/PR/merge are not authorized or tested. At the time of this 2026-10-18 record, master-versus-develop/main policy was unresolved; that branch-policy item is superseded for current guidance by the 2026-10-19 decision below. Local repair and local commit completed, not all diagram behavior tested. See [[workflows/loops/code-develop-loop-repair-20261018|run record]] for identifiers, exact commands, branch evidence, limitations and next owner.

**Reporting recovery:** Tester initially sent a malformed raw lifecycle payload and received HTTP 400 (invalid prompt status/message fields, missing activity). Corrected prompt and request succeeded through `Send-LoopReport.ps1`. Record actual recovery, not flawless automatic compliance or a server defect. Existing helper 47 cases and Node 11/11 PASS remain unchanged; no rerun.

**Persistence record:** 2026-10-18; owner Documentation Analyst; task `persist-final-retest`; coordinator Platform Manager. Reconciled live `/api/events` with the supplied final decision and actual narrow tester return. Updated only this issue specification and its existing linked run; retained [[Workflows]] and all existing links. No nested agents, application edits, Git operations, extra tests, installs or extra wiki pages. Parent remains `blocked` for the full user outcome.

## Branch and review plan

- **Repository:** `ictnet-solutions/stoiq`.
- **Source branch:** The isolated README test used parent/source `develop` SHA `0b7f24cf6b94d09df29e1c619a941a0dc7b79623`. Test Specialist reports the separate dirty root checkout was `feature/3-agent-promotion-fleet-expansion` at `7cb23c35514ff4ce765e6ab86ec6d9954e32505f`; this is not the isolated test branch.
- **Feature branch proposal:** `fix/<issue-number>-code-develop-loop-repair` after any separately authorized issue decision. No issue number exists or is authorized now; actual isolated README test branch is `docs/loop-test-20261018`, not a production feature branch.
- **Independent PR target (historical 2026-10-18 record):** `develop` per checked `GIT_STRATEGY.md` for feature work; Test Specialist then reported the diagram `Master` versus repository `develop/main` policy unresolved. This uncertainty is superseded by the 2026-10-19 decision recorded below; the historical report is retained, not silently overwritten. No PR is authorized.
- **Issue/branch/PR links:** None. GitHub issue creation, push, PR, merge and closure are not authorized.
- **Review/CI:** Independent local exact-SHA acceptance returned by Test Specialist; full smoke/full diagram remain blocked. Required CI names and broader review evidence remain pending; no CI acceptance claimed.
- **Publication/merge/cleanup:** No authorization for issue creation, push, PR, merge, issue closure or branch/worktree deletion. Local isolated README-only test commit is authorized only.

## Branch-policy supersession — 2026-10-19

The master-versus-develop/main question recorded above and in the 2026-10-18 acceptance/open-gap history is **resolved for current workflow guidance** by the user-approved policy effective 2026-10-19 in `.github/instructions/branch-release-policy.instructions.md`. See [[Branch and Release Policy Decision - 2026-10-19]] for the complete rules and source trace.

- New development/feature branches always start from `develop`; record its actual branch-point SHA. Independently test/sign off the exact feature SHA before an authorized PR to `develop`.
- Release promotion uses an exact `develop` SHA, full-smoke PASS, and explicit Test Specialist plus Platform Manager release-readiness sign-offs on that same SHA before an authorized `develop` → `master` PR. Candidate changes invalidate both approvals.
- After authorized merge, verify the resulting `master` release commit; confirm the approved version before creating a new, non-overwritten tag on that commit; then publish and verify the GitHub release, notes and tag/commit relationship. Policy approval is not publication authorization.
- **Scope of supersession:** only the branch/PR-target policy uncertainty is closed. No evidence was added that resolves the `package.json` conflict, full-smoke/full-diagram blockers, exact-SHA acceptance outside the README-only test, frontmatter parser gap, GitHub issue/PR state, CI/review gates, or any other acceptance gap. Existing 2026-10-18 results and blockers remain as recorded.

Persistence record: 2026-10-19; owner Documentation Analyst (`documentation-analyst`); coordinator Platform Manager; requestId `1632968d-950c-4c54-997a-a9516d35d961`; taskId `document-branch-release-policy`. Sources were read in this task: `.github/instructions/branch-release-policy.instructions.md` and `GIT_STRATEGY.md`. No GitHub, Git, application or publication operation was performed.

## Risks, dependencies and rollback

- **Risk:** The original workspace has pre-existing dirty edits, including `README.md`. Never stage, overwrite, stash, reset or commit them. Use a separate isolated worktree and compare original workspace state before/after.
- **Risk:** The raw diagram's reported node/edge count is supplied research, not independently inspected for this specification. Verify mappings before claiming coverage; retain the source unchanged.
- **Risk:** Local-only test acceptance is not equivalent to pushed-SHA, PR, merge or full workflow acceptance. State this limitation explicitly.
- **Dependencies:** Identify the actual loop-agent instruction path and existing test/reporting harness; neither was supplied as a path here.
- **Rollback:** Keep the isolated local test commit and workspace separate. If the test needs correction, use an explicitly recorded corrective change in that isolated branch. Do not revert or alter pre-existing workspace edits; do not delete branch/worktree without separate authorization.

## Documentation and follow-up

- Update the relevant workflow/agent instructions and node-edge reference as part of implementation; leave the raw diagram unchanged.
- Record exact validation commands, outputs, commit SHA, matrix coverage, blockers and next owner in the linked run record.
- Platform Manager owns parent closure, authorized routing of pre-existing package conflicts and remaining Tester matrix/frontmatter prerequisites, and separate user publication authorization. The branch-policy decision is documented in [[Branch and Release Policy Decision - 2026-10-19]]. No parser installation or governance change is approved. Local exact-SHA acceptance has returned; broader acceptance still requires missing evidence. Relay business/action follow-up to Secretary without creating a duplicate assignment.
