---
title: "Issue #14 Windows CRLF smoke - 2026-11-23"
type: loop-run
status: historical-failure
created: 2026-11-23
updated: 2026-11-23
source_paths:
  - "http://127.0.0.1:4173/api/state (isolated fleet, event 4fcb0064-f8f3-4af2-a8ec-3c5b2bd2a2e0)"
  - ".github/instructions/branch-release-policy.instructions.md"
  - ".github/skills/code-develop-loop/SKILL.md"
  - "Session-only isolated command-center event history (events.json; events a9b5d05b-d0f1-4bcc-be35-5e427b2f646f, 11de9ecf-95d7-4298-bd56-2651d86e1371, 133165c3-bae9-424a-9f3f-c575ded66233, ac03a7ad-f6e0-45f4-892f-5bf71e11a384, 401a55f0-24a7-4caf-9e53-d5a7cc0ebea0, 41a27f4e-c12d-42f1-b8bb-d91cad9ef683)"
related:
  - "[[workflows/issues/issue-14-workflow-policy-alignment|Issue #14 workflow policy alignment]]"
  - "[[Workflows]]"
---

# Issue #14: historical Windows CRLF smoke

- **Verdict:** `TESTING FAILED` — **7 PASS / 1 FAIL / 5 BLOCKED**, comprising 12 required rows and the post-smoke documentation/MOC gate. Tester `test-specialist` returned to Platform Manager on 2026-11-23 at 00:52:20 UTC, event `4fcb0064-f8f3-4af2-a8ec-3c5b2bd2a2e0`. Parent requestId `e99e5e58-95d1-4ff0-9cc3-30bc39cbb662`; smoke taskId `issue14-full-smoke`.
- **Tested candidate:** `21fb8e3c85aa5d5e9f7328c6cefe60bbbb421c36`, branch `docs/14-workflow-policy-alignment-linked`, feature PR target `develop`. Tester reported local and pushed SHA equal; no PR. Issue branch creation and native link evidence: [[workflows/issues/issue-14-workflow-policy-alignment|issue specification]]. Actual `develop` branch-point SHA is not established by this record.
- **Execution:** isolated local fleet/browser smoke, not complete diagram execution or release acceptance. Diagram rendered 58 vertices / 41 edges, idle arrows 0; isolated synthetic processing-to-success arrow fixture 1 -> 0. Reload persistence passed, but process-restart persistence was blocked. Synthetic transport messages do not prove agent invocation or all communication edges.
- **Other reported passes:** fleet 14 identities/parent links, lifecycle and API validation, SSE and visible request feed, status filters/colors, responsive layout, isolated API performance, and static agent/policy/wiki checks. Synthetic request `smoke-issue14-retest-1795394897060` ended stale. The tester reported `Test-LoopReport.ps1` 63 checks passed.

## Failure and remaining coverage

`DEF-WIN-CRLF-01` (P2): normal Windows checkout with `core.autocrlf=true` produced CRLF bytes and startup error **“Amended source revision hash does not match the approved diagram.”** The approved LF SHA-256 was `df42a36e39d8c07638c541c4bbe68e144ba9272396fed5b140e6387c86d22c33`; simulated CRLF SHA-256 was `e54fcef289e80eb5d37c35e96142cf23f6f72e9948b4a9ee79e069ec538a6a83`. Isolated instance health and diagram passed only after LF normalization, not standard Windows startup acceptance. The tester reported the diagram's preexisting Git `M` had bytes equal to HEAD, not a content edit.

Blocked at that historical verdict: restart persistence; complete required cross-fleet and ordered implementation -> test -> docs communications; application-defect invocation/retest; and post-smoke linked documentation/MOC. Actual Secretary -> Research Analyst and Secretary -> Documentation Analyst invocation, acknowledgment, return and terminal events were verified by the tester, but do not establish other edges. Tester lacked supported invocation for remaining routes. The original smoke verdict remains failed; this later wiki record addresses the documentation deliverable, not the other gates or a retroactive PASS.

## Later follow-up, not a new acceptance

- Lead Developer reported a dirty-worktree CRLF fix and Senior Developer review, including correction of a tamper-test defect, in event `86a0f6a0-84ad-4f50-9c00-8045e69d41af`.
- Independent Test Specialist returned **BLOCKED** for the dirty candidate in event `978c9444-97dd-4dfe-a7d1-919e4b6b940f`: focused API tests 3/3 and a three-file isolated checkout-index fixture passed; browser testing was blocked by missing Playwright, and complete fresh normal checkout/full-server startup and immutable commit acceptance were not established. These results are not a full smoke or proof that the historical failure passed.
- Development Manager assigned this documentation-only follow-up in event `a22652ec-79cd-4f51-9659-0beff93120dd`, taskId `issue14-win-crlf-smoke-docs`; Documentation Analyst acknowledged in event `a96bf32a-6e7d-4c13-b527-dd511a741d01`. An earlier documentation task was reported blocked for unavailable target access in event `27219911-1b92-4bb4-b2d0-ddfd4ae908e9`; this invocation verified the authorized target and wrote this record. API messages alone are not invocation or recipient acknowledgment.
- Documentation Analyst's bounded outcome: this local record and its [[Workflows|workflow MOC]] link. Link targets, identifiers, worktree status and `git diff --check` were checked locally; no application or smoke tests were rerun. The isolated event endpoint is local and may not be durable; retain the cited evidence when available.

## Exact-SHA retest and documentation follow-up

- Independent Test Specialist result event `a9b5d05b-d0f1-4bcc-be35-5e427b2f646f` reports `TESTING PASSED`, **13 passed / 0 failed / 0 blocked**, for local-only exact candidate `d8eb414f845417133f0a6205e005b2bb9966f204`, branch `docs/14-workflow-policy-alignment-linked`, parent requestId `e99e5e58-95d1-4ff0-9cc3-30bc39cbb662`, test taskId `issue14-ra-return-recheck`. It supersedes the tester's preceding `BLOCKED` report, event `11de9ecf-95d7-4298-bd56-2651d86e1371`, only; it does not rewrite the historical failure above.
- Documentation Analyst acknowledged this post-smoke assignment under taskId `issue14-d8-smoke-documentation` in prompt event `dfe6ad63-3ef2-430f-882c-8a2ffd30a33a`, reported working in event `f7acf487-1b10-4729-8587-a19b9eb204a7`, returned the result to Platform Manager in message event `3f9794af-fbd2-4f36-a6ee-7b7809ea7314`, and completed in event `5229d788-0211-4ce6-abdc-49d46b7eee39`.
- The prior blocker was caused by a mistyped return-event ID. Corrected persisted evidence is the Research Analyst result `133165c3-bae9-424a-9f3f-c575ded66233`, completed lifecycle `ac03a7ad-f6e0-45f4-892f-5bf71e11a384`, Secretary acknowledgment `401a55f0-24a7-4caf-9e53-d5a7cc0ebea0`, and coordinator relay `41a27f4e-c12d-42f1-b8bb-d91cad9ef683`. The tester withdrew the resulting blocker in the revised verdict.
- The tester reported the focused API suite **3/3**, `npm test` exit **0**, and `node tests/full-smoke-test.mjs` technical smoke **PASS** for the exact d8 candidate. These are reported results from event `a9b5d05b-d0f1-4bcc-be35-5e427b2f646f`; this documentation task did not rerun tests.
- This was explicitly local-only. No push, PR, CI run, merge, issue closure, or release is claimed. At the time of this documentation, these wiki edits were uncommitted; any later commit, including a documentation-only commit, changes the accepted SHA and requires its own independent exact-SHA acceptance. No commit was made during this documentation task.

## Gates and next owners

The later independent Test Specialist retest passed at exact d8 in local-only mode; the earlier `21fb8e3c85aa5d5e9f7328c6cefe60bbbb421c36` historical failure remains recorded. At the time this run-record update was made, it was uncommitted; if later committed, the new exact SHA requires independent acceptance. No push, PR, CI, merge, issue closure or release is claimed. Feature PR to `develop` remains separately gated by exact-head acceptance, required review/CI and authorization. Release requires a recorded `develop` candidate SHA, full smoke PASS and explicit Test Specialist and Platform Manager sign-offs at that same SHA before a separately authorized `develop` -> `master` release PR. Verified merge SHA, new tag/target SHA, release URL and release notes are unavailable; publication and remote persistence remain untested. Platform Manager owns parent gate reconciliation.
