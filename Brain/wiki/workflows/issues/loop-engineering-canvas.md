---
title: "Loop engineering canvas"
type: issue-specification
status: original-ui-partial-delivery-executor-added-separately-activation-pending
created: 2026-10-17
updated: 2026-10-17
request_id: "loops-ui-20261017-001"
task_id: "loops-ui-results"
specification_task_id: "loops-ui-specification"
owner: "documentation-analyst"
coordinator: "platform-manager"
source_paths:
  - "agent-events.json"
  - ".github/skills/code-develop-loop/SKILL.md"
  - ".github/skills/code-develop-loop/references/issue-specification.md"
  - ".github/instructions/company-profile.instructions.md"
  - "GIT_STRATEGY.md"
  - "package.json"
  - "README.md"
  - "loops-domain.mjs"
  - "loops.html"
  - "tests/loops-independent.acceptance.mjs"
  - "tests/loops-fixes.playwright.mjs"
related:
  - "[[Workflows]]"
  - "[[Code Develop Loop]]"
  - "[[workflows/loops/loops-ui-20261017|Loops UI run - 2026-10-17]]"
  - "[[workflows/issues/loops-local-copilot-executor|Later local executor specification/results]]"
  - "[[workflows/loops/loops-executor-20261017|Later local executor run audit]]"
---

# Loop engineering canvas

## Title, type and labels

- **Title:** Add a goal-driven Loops workspace with an honest engineering flow and scoped diagnostics.
- **Type:** Feature; proposed label `enhancement`. Existing GitHub labels are **not verified**; no label was applied.
- **Request / task:** `loops-ui-20261017-001` / `loops-ui-specification`.
- **Run:** [[workflows/loops/loops-ui-20261017|Loops UI run - 2026-10-17]].
- **Research revision:** Research Analyst's returned brief, recorded in `agent-events.json`, event `7f4b7bcf-ddd8-44c0-aec4-ca9b3657a446`, 2026-10-17T07:07:01.740Z. No separate revision ID was supplied.
- **Final approval:** Platform Manager event `8bc12626-1728-406b-ae1e-c2d86a30c157`, 2026-10-17T07:07:55.566Z: `APPROVED WITH CHANGES` then `APPROVED`, local UI/API scope only. Assignment event `363acfce-1c13-4b2b-8c47-b00c387a52b9` confirms amendments.
- Originally a local preimplementation specification. **Original UI result:** partial local delivery with no runner in that task; a separate later goal-analysis executor is reported locally and activation remains pending. Not a published GitHub issue or exact-SHA implementation acceptance. The approved UI targets below remain intact; the coverage matrix records what shipped for that task.

## Summary and background

Agent control's company goal is not set in the authoritative company profile. The user wants a new **Loops** menu and dedicated, visually neat, goal-driven engineering canvas similar to Overview, with visible progress, diagnostics and heartbeats.

The research and implementation claims below describe the original UI task and its dated results. At that task's research point, no backend executor existed. The later local Copilot goal-analysis executor is documented separately in [[workflows/issues/loops-local-copilot-executor|its specification/results]] and [[workflows/loops/loops-executor-20261017|its run audit]]. That executor does not implement the original twelve-stage autonomous code workflow, and its live activation remains pending.

**In scope:** `/loops`, local UI/API work, named definitions with goal/owner, New/Save/Open/Delete, a canonical twelve-stage flow, separate owner-scoped definition/run persistence, real scoped observation, accessible responsive details/debug, and actionable blocked-execution handoff.

**Out of scope:** autonomous runner/adapter implementation, simulated progress or heartbeats, global fleet activity caused by loop controls, customization changes, GitHub issue publication, branch creation, commit, push, PR, merge, issue closure and branch cleanup. Direct user confirmation authorizes the stated UI scope; no invented CEO approval gate is required.

## Acceptance criteria

These are the original full targets, not a completed checklist. Use the dated delivery matrix below for actual coverage; a passing fallback does not satisfy missing execution/observation capabilities.

- [ ] **AC-01 — Navigation/layout:** A Loops menu opens `/loops` directly and after reload. Reuse the current visual shell, spacing and responsive grid. Overview/Admin remain functional. Desktop and mobile layouts retain usable canvas, controls, selection details and collapsible diagnostics without overlapping controls.
- [ ] **AC-02 — Definition controls:** New creates a local unsaved definition; Save persists it; Open lists only the selected owner's definitions and restores the exact saved name, goal and flow. Name, goal and owner are visibly required, validated client/server-side, and whitespace-only/missing/invalid inputs are rejected without persistence. Show actionable validation/save/load errors; failed saves preserve the draft.
- [ ] **AC-03 — Identity/persistence:** Definitions and run attempts use distinct persisted schemas and stable IDs, scoped by owner and loop; each run correlates its own run ID, request ID and task/stage evidence. Reopen after browser reload and isolated server restart preserves saved definitions and run observations without rewriting design flows or global agents.
- [ ] **AC-04 — Isolation:** Two owners with the same loop name and two loops/runs sharing an agent cannot read, overwrite, delete, or attribute observations across scope through UI/API. Invalid foreign owner/loop/run references are rejected before writes. Editing a definition cannot rewrite historical run evidence.
- [ ] **AC-05 — Destructive/unsaved safeguards:** Delete identifies the exact owner/loop and requires explicit confirmation. Cancel performs no mutation. New/Open/navigation with unsaved edits warns before discarding. Definition deletion never silently cascades to unrelated or historical runs; preserve run audit records and display missing-definition state. Do not introduce a retention/deletion-policy change without Platform Manager review.
- [ ] **AC-06 — Canonical diagram:** Display all twelve stages, in the order below, with correct edges, labeled gated branches and clear owners. Each node is selectable by pointer and keyboard; details expose purpose, prerequisites, actual status text and evidence/blocker. Color alone never conveys state. External stages remain visibly not run/not authorized, not completed or silently skipped.
- [ ] **AC-07 — Gate behavior:** Research amendments return for final approval; declined research stops; more research returns to research. Missing authority/tools/invocation blocks the relevant gate. Failed tests route to the correct owner and retest; any new commit invalidates exact-SHA acceptance. PR waits for independent current-SHA pass, docs and publication authority; merge/closure/cleanup remain separately gated. Drawing or selecting a node performs no external action.
- [ ] **AC-08 — Truthful Execute Goal:** With no authorized runner, Execute visibly reports **“Execution blocked: no supported agent-invocation adapter is configured.”** Provide Copy/Start handoff instructions containing the selected goal, owner, loop/run identity, request ID, next ready stage and required acknowledgment. Copy prepares text only; Start handoff must describe its actual manual/communication effect and never claim an agent started. A locally persisted blocked attempt/diagnostic is allowed; no agent dispatch, stage advancement, fake heartbeat, retry execution, Git/GitHub or fleet mutation occurs.
- [ ] **AC-09 — Scoped observation:** Status/progress/diagnostics derive only from actual observations correlated to the selected owner/loop/run/request/task. Unknown or missing evidence is labeled unknown/not observed, never inferred from global fleet activity or elapsed time. Completed-stage counts, if shown, count only evidenced completed stages. Show event source/time and actual blocker; transport receipts/messages/retry ticks are not invocation or recipient acknowledgment.
- [ ] **AC-10 — SSE/reconnect:** Scope/filter real events before attributing them to a run. Switching loops/runs, duplicate delivery, reconnect/replay, out-of-order events and disconnect cannot leak other runs or overwrite a newer terminal state. Show connecting/disconnected/reconnecting truthfully; reconnect itself cannot start a run or manufacture progress.
- [ ] **AC-11 — Heartbeat/debug:** Show last actual run-scoped heartbeat and age, or “No heartbeat observed.” Document/display the stale threshold; crossing it may mark observation stale, never fabricate activity or successful completion. Distinguish run liveness from server/SSE connectivity. Terminal/missing/stale/offline states remain explicit; debug is collapsible, scoped and free of secrets/PI data.
- [ ] **AC-12 — Accessibility/regression/evidence:** Keyboard-operable controls/nodes/dialogs, visible focus, accessible names, readable status text and appropriate live announcements work on desktop/mobile. Required unit/integration/browser regressions pass in isolated storage/runtime; attach actual desktop/mobile screenshots, criterion results and limitations. Update application/API documentation and this run record before implementation sign-off; never claim autonomous execution delivered.

## Technical approach

### UI and data boundaries

Reuse the existing shell/grid/diagnostics presentation, not the design-flow schema. Provide a dedicated `/loops` page with toolbar, name/goal/owner fields, flow canvas, selected-stage details and a collapsible observation panel. Keep definition editing separate from run selection and historical evidence.

Use separate persisted owner-scoped definition and run collections. A definition holds stable identity, name, goal, owner and canonical flow/version metadata. A run holds its definition identity/snapshot, correlation IDs, observed stage state, evidence timestamps and blocked reason. Server validation must precede writes. Validate untrusted IDs, escape rendered content, reject path traversal and foreign references; owner scoping is not a claim of authentication/security isolation beyond verified server controls.

Observe existing transport without representing it as a runner. Do not create timer-driven demonstration progress. A heartbeat-age timer may update age/staleness only. Exact new API names/storage locations remain Developer design details within this contract, not verified existing endpoints. No raw-source migration, new dependencies, or retention-policy change is required.

### Canonical flow and edges

| Stage | Owner | Forward gate / explicit branch |
| --- | --- | --- |
| 1. Intake | Platform Manager | Scope, authority, branches and risks recorded before research |
| 2. Research | Research Analyst | Actual evidence return to Platform Manager |
| 3. Research gate | Platform Manager | Final APPROVED → 4; APPROVED WITH CHANGES / NEEDS MORE RESEARCH → 2 then 3; DECLINED → stopped |
| 4. Issue specification | Documentation Analyst | Approved, linked specification complete → 5 |
| 5. Duplicate search and issue | Developer | Publication authorized, `gh`/auth/labels verified, duplicates resolved → 6; otherwise blocked |
| 6. Feature branch | Developer | Authorized source/feature/independent target verified → 7; explicitly approved reuse is distinguishable from creating a branch |
| 7. Implement | Developer; Platform Manager for customization only | Approved scope → 8; expanded risk/scope → research/review |
| 8. Local checks | Developer | Required checks/docs pass → 9; defects → 7 then 8 |
| 9. Selective commit and push | Developer | Separately authorized, verified stable remote SHA → 10 |
| 10. Independent acceptance | Test Specialist | Current-SHA TESTING PASSED → 11; failure → correct implementation owner, then checks/new SHA/retest; missing evidence → blocked |
| 11. Pull request | Developer / Platform Manager | Explicit publication authority, tested head, docs, CI/reviews → 12; changed head → revalidation |
| 12. Merge and closure | Authorized actor / Documentation Analyst | Separate merge/closure/cleanup authorities, verified result and linked documentation; otherwise blocked |

Represent this workflow without executing external stages. This local-only authorization is not a canonical full feature-loop completion; stages 5/6/9–12 are not run here. Local UI implementation may proceed only under the specifically recorded scope after coordinator completeness review.

### Expected implementation paths and owners

- Developer: `agent-command-center.html` (navigation/shared shell), `agent-command-server.mjs` (route/API/persistence), `command-center-state.mjs` if shared validation is appropriate; new dedicated Loops page/module/storage paths as needed and recorded before changes.
- Developer tests: `agent-command-server.test.mjs`, `command-center-state.test.mjs` where applicable, new Loops browser/integration coverage in `tests/`; preserve existing canvas tests and unrelated dirty work.
- Developer application docs: `README.md` and relevant API/UI documentation.
- Documentation Analyst: this specification, [[workflows/loops/loops-ui-20261017|run record]] and [[Workflows]].
- Alternatives rejected: reuse design-flow persistence (wrong schema); treat message/retry APIs as invocation (false execution); simulated heartbeat/progress (misleading); autonomous adapter now (not approved).

## Test plan

All implementation checks below are **required/planned, not run by this documentation task**.

| Criteria | Checks / real command or steps | Expected evidence |
| --- | --- | --- |
| AC-02–05 | Unit/server tests: valid and invalid name/goal/owner; owner/loop/run CRUD; reopen; isolated restart; foreign references; delete/cancel; draft-save failure | Assertions, persisted isolated fixtures, no cross-scope/global changes |
| AC-06–09 | Diagram/edge tests for all 12 stages and gate branches; select each node; Execute without runner; inspect API writes and fleet/events before/after | Exact statuses/edges; blocked diagnostic only; zero dispatch/external/fake-activity effects |
| AC-09–11 | Inject scoped/unrelated/missing/duplicate/out-of-order observations into isolated runtime; switch runs; drop/reconnect SSE; missing/stale/terminal heartbeat cases | Only matching observations attributed; no replay regression or invented heartbeat |
| AC-01,05,12 | Browser tests: New/Save/Open/Delete/reload, unsaved dialogs, direct `/loops`, desktop/mobile, keyboard/focus/accessibility, debug toggle | Actual desktop/mobile screenshots and reproducible browser results |
| AC-01–12 regression | `npm run test:state`; `npm run test:server`; `npm run test:playwright`; full `npm test` after new coverage is wired | Actual counts/results, isolated environment, defects/retests and artifacts |
| AC-12 documentation | Inspect README/API contract, spec/run links and stated execution limitation | Updated paths; no autonomous-execution claim |

Scripts above were read in `package.json`. There are no separate lint/type/build scripts in that manifest; do not invent passes or install tooling. New Loops test filenames/commands and required CI names must be recorded when implemented. Existing tests alone do not cover this new feature. Independent exact-SHA acceptance is a later gate requiring separately authorized stable publication; local uncommitted tests must be labeled as such.

## Branch and review plan

- **Repository:** `ictnet-solutions/stoiq`.
- **sourceBranch / source base:** `develop` / supplied short SHA `0b7f24c`; not freshly verified by this task.
- **Current working / reused featureBranch:** `feature/3-agent-promotion-fleet-expansion`, supplied by coordinator/user. No switch or new branch is authorized or needed for this local task.
- **Proposed future feature branch:** `feat/<issue-number>-loop-engineering-canvas`, proposal only if a separately authorized publication run requires it. There is no issue number; never create a branch using the literal placeholder.
- **Independent prTargetBranch:** `develop` proposed under `GIT_STRATEGY.md`; not inferred from the current branch, and must be confirmed before any future PR.
- **Actual issue/PR/native linkage:** none. `gh` absent per supplied evidence, not checked by executing it here.
- **Review:** Platform Manager checks spec completeness and later coordinates Developer/Test Specialist evidence. Required CI/protection/reviewer details are unverified and block future publication/merge, not this local specification.
- **Authority:** local application UI/API implementation approved; this worker may write wiki only. No issue/new branch/commit/push/PR/merge/close/cleanup authority. Generic draft-PR/auto-merge guidance does not override the canonical loop gates.

## Risks, dependencies and rollback

- **Execution gap at original UI-task time:** No backend executor or supported agent-invocation adapter existed. The separately approved goal-analysis executor now addresses bounded analysis only; full twelve-stage execution, correlated workflow-stage approval/dispatch and live heartbeat remain outside that result.
- **Misattribution/privacy:** Global SSE is not loop evidence or an authorization boundary. Filter and validate scoped identifiers; do not retain secrets, personal information or raw sensitive logs.
- **Data loss:** Preserve unrelated dirty canvas/wiki/source files. Avoid migrations and silent cascade deletion. Persist failures must leave recoverable drafts and existing records intact.
- **Dependencies:** Existing server/UI/state architecture and Playwright; no new package dependency approved/needed.
- **Rollback owner:** Developer for application changes, Documentation Analyst for these wiki pages. Revert only reviewed feature-specific changes/links under appropriate authority; disable/remove new navigation/route without changing old canvas data. Preserve new run records and existing storage rather than destructive cleanup; any retention/deletion change returns to Platform Manager.

## Documentation and follow-up

Link [[Workflows]], [[Code Develop Loop]] and [[workflows/loops/loops-ui-20261017|the run audit]]. Keep raw supplied sources unchanged, including `Brain/Product Development/loop.md` and `code develop loop.drawio`; they were not independently reread in this task.

The specification task delivered no implementation. That historical state is superseded by the results below; the original UI task's autonomous twelve-stage execution goal remains undelivered.

## Actual delivery and criterion coverage — 2026-10-17

**Results task:** `loops-ui-results`; Documentation Analyst; coordinator Platform Manager; same request `loops-ui-20261017-001`. Agent control's authoritative company goal remains not set when read.

Local dirty-runtime delivery includes `/loops`, Overview/Admin desktop/mobile navigation, name/goal/owner and New/Save/Open/Delete, strict validation/errors, separate owner-scoped definitions/attempts, a native connected twelve-stage guide with sixteen routed edges, labeled gates/rework and selectable details. Execute Goal sits near the goal. Debug is collapsible; request ID and manual host handoff can be copied.

**At this UI run's results snapshot, Execute did not execute the goal.** It persisted a blocked attempt with the exact AC-08 blocker, `invocationAttempted: false`, no current stage, no stage evidence, and no observed heartbeat. The manual handoff was prompt text for an authorized host, not dispatch or acknowledgment. No executor/observation bridge was delivered within that UI task. Its blocked attempts remain historical; later new attempts can use the separately documented goal-analysis executor. Original automatic twelve-stage execution/live heartbeat is **not delivered**.

| Criterion | Actual coverage | Evidence / remaining gap |
| --- | --- | --- |
| AC-01 | Delivered locally | Direct/reload route and Overview/Admin/Loops desktop/mobile menus retested. Final diagram: 390px viewport/document width, 626px flow height, sixteen edges, zero card intersections. Not the height of the whole page. |
| AC-02 | Delivered locally | CRUD, string/length/owner validation, errors and draft preservation pass; duplicate writes and coercion fixed/retested. |
| AC-03 | Partial | Separate stable definition/attempt IDs, immutable goal snapshots and reload/isolated restart persistence pass. Real run observations unavailable. |
| AC-04 | Partial | Owner/loop API scoping and UI context/late-response safeguards pass. Owner selection is not authentication; live observation attribution cannot be tested without a bridge. |
| AC-05 | Delivered locally | Exact delete/cancel and unsaved safeguards retested; owner cancellation restores prior scope; historical attempts preserved. No retention-policy change. |
| AC-06 | Delivered locally | Connected twelve-stage diagram, branch/gate labels, owners, keyboard selection and text alternative retested; guide is not a live trace. |
| AC-07 | Partial | Correct gate/rework guidance and inert selection delivered. Actual runtime gate enforcement/advancement unavailable and external actions unrun. |
| AC-08 | Delivered fallback only | Exact blocked diagnostic, persisted blocked attempt, correctly scoped manual prompt, no dispatch/stage/heartbeat/global-event mutation. Does not satisfy original automatic-execution goal. |
| AC-09 | Partial | Honest empty evidence and corrected owner/loop/attempt selection; no fabricated progress. Ingesting/attributing actual scoped observations remains unavailable. |
| AC-10 | Blocked / not implemented | No Loops SSE or reconnect/replay adapter. Loops duplicate/out-of-order/reconnect observation scenarios untested. Command-center SSE checks are separate regression evidence. |
| AC-11 | Partial | “No heartbeat observed,” unknown liveness, five-minute threshold and collapsible debug delivered. Actual heartbeat age/stale/offline/terminal observation transitions untested and undelivered. |
| AC-12 | Partial | Independent local 26/26, fixes/browser/API/regressions and screenshot review returned; wiki updated here. No full actual-agent smoke, exact-pushed-SHA acceptance or live activation. |

### Actual approach, tests and evidence

- Storage: `<PROFILES_DIR>/<ownerId>/loops/definitions/` and `runs/`; deleting a definition preserves historical attempts. API/limitations: [README Loops section](../../../../README.md#loops-engineering-canvas); implementation: `loops-domain.mjs`, `loops.html`, `loops-navigation.js`, `agent-command-server.mjs`.
- All seven defects `LOOP-01`–`LOOP-07` fixed by Developer and independently retested; defect/evidence chain lives in [[workflows/loops/loops-ui-20261017|the run audit]]. Earlier failures are retained there.
- Actual Tester return: `agent-events.json` event `d4eacfed-8aff-4500-8c1c-7eaf24f74eba`, corrected final runner wiring/result `8c09bb01-3c92-4b75-86d5-53947e3ec99a`; PM acknowledgment `094705ae-252f-4367-bc60-555674baf7f5`. Unchanged `tests/loops-independent.acceptance.mjs`: **26 pass / 0 fail**, `sourceChangedDuringTest=[]`, against frozen uncommitted runtime content, **not HEAD**.
- Final reported `npm test` exit 0 after test-only `package.json` wiring: state 4/4, server 6/6, Loops API 1/1, Loops browser, independent 26/26, fixes browser, command-center/canvas-tabs/token-utilization/canvas-isolation browser suites. Manifest read: standard `test:loops` now includes independent/fixes selectors. Documentation Analyst did not rerun tests.
- Screenshot evidence: `C:/Users/user/.copilot/session-state/ab745313-cb67-4a13-aa5b-376e8a5eb75a/files/loops-fixes-desktop.png`, `loops-fixes-mobile.png`, `loops-fixes-desktop-diagram.png`, `loops-fixes-mobile-diagram.png`. Files listed locally; visual review attributed to Tester, not this worker. Session paths are not committed artifacts.

### Remaining gates, activation and rollback

- **Next owner at this UI run's close: Platform Manager.** The subsequent executor task implemented bounded analysis locally; PM now owns actual restart evidence and remaining scope/gates. Do not describe the original twelve-stage request as complete.
- Do not expose Loops beyond trusted localhost without suitable access/security protections. Owner selection alone is not caller authentication.
- Supplied existing HEAD `0b7f24cf6b94d09df29e1c619a941a0dc7b79623` and current branch `feature/3-agent-promotion-fleet-expansion` remain context only; application/docs are dirty. Source `develop`, proposed future feature `feat/<issue-number>-loop-engineering-canvas`, independent PR target `develop` retain their earlier proposal/verification limits.
- Activation requires an approved server restart **then browser refresh** using the original configuration. No live restart performed by this task or claimed from tests.
- No GitHub issue, branch creation/switch, commit, push, PR or merge; no stable feature-SHA acceptance, CI or publication approval. `CC-REPORT-01` heartbeat/request attribution is a separate pre-existing follow-up, not fixed.
- Existing rollback plan remains: Developer reverts only reviewed feature-specific runtime/navigation changes if authorized; Documentation Analyst reverses only this task's wiki changes. Preserve historical attempts, raw sources and unrelated dirty work; no deletion/retention change.
- Navigation/context: [[Code Develop Loop#Local Loops workspace — partial delivery and executor status]] → this specification → [[workflows/loops/loops-ui-20261017|run audit]]; both linked from [[Workflows]].

### Later executor status — 2026-10-17

The original UI audit's statements that Execute only persists a blocked attempt and that no executor exists were accurate for its own results snapshot; they are now superseded for new local goal-analysis attempts by the separately recorded executor work. The supplied later result reports a real no-tools Local Copilot analysis mode, with successful runs ending at `awaiting_review`. It does not retroactively change this UI run's blocked attempts or satisfy the twelve-stage execution target.

Local functional checks passed against an uncommitted snapshot, but the Test Specialist's formal verdict is **BLOCKED** because no stable pushed commit identifies the tested fixes. Restart was authorized after testing, but no activation result is recorded. Do not claim live activation, exact pushed-SHA acceptance, GitHub publication or full Code Develop Loop completion. See [[workflows/issues/loops-local-copilot-executor|current executor specification/results]] and [[workflows/loops/loops-executor-20261017|current executor run audit]].
