---
title: "Canvas Agent Isolation - 2026-10-17"
type: workflow-log
source_paths:
  - "README.md"
  - "command-center-state.mjs"
  - "command-center-state.test.mjs"
  - "agent-command-server.mjs"
  - "agent-command-server.test.mjs"
  - "agent-command-center.html"
  - "package.json"
  - "tests/canvas-agent-isolation.playwright.mjs"
  - "tests/canvas-isolation.acceptance.mjs"
  - "tests/canvas-tabs.playwright.mjs"
  - "tests/canvas-persona-persistence.playwright.mjs"
  - "tests/canvas-connector-motion.playwright.mjs"
  - "tests/custom-agent-navigation.playwright.mjs"
  - "tests/communication-navigation.playwright.mjs"
  - "tests/communication-flow.playwright.mjs"
  - "agent-command-server.test.mjs"
  - "tests/command-center.playwright.mjs"
  - ".github/skills/code-develop-loop/scripts/Test-LoopReport.ps1"
  - "agent-events.json"
related:
  - "[[Workflows]]"
  - "[[Command Center Change Log - 2026-09-12]]"
  - "[[Design Flow Feature Validation - 2026-10-13]]"
  - "[[Fleet Coordination]]"
  - "[[Agent Fleet]]"
status: documented-isolated-acceptance
created: 2026-10-17
updated: 2026-10-20
request_id: "canvas-agent-isolation-20261017-001"
coordinator: "platform-manager"
owner: "documentation-analyst"
latest_request_id: "b52b7f85-6b8e-49c5-8b09-30e132a495e2"
latest_task_id: "canvas-repair-final-record"
---

# Canvas Agent Isolation - 2026-10-17

## Outcome and scope

Agent control; company goal not set in `.github/instructions/company-profile.instructions.md` when read.

Developer implemented canvas-local instances and fixed CAI-001. Test Specialist accepted isolated current-code behavior: **23 test/check/runner units passed, zero failed or blocked within scope**. These are not individual assertions. Documentation Analyst recorded the result on 2026-10-17 and linked it from [[Workflows]]; bounded documentation task completed, result returned for coordinator relay.

**Historical scope (2026-10-17): not live-activated; not a full fleet execution smoke test; no user-data migration run.** The 2026-10-17 result updates the canvas identity/mutation contract relative to [[Design Flow Feature Validation - 2026-10-13]]. Its earlier non-activation state is preserved as history; see the dated 2026-10-19 runtime acceptance below for subsequent activation and current hash-scoped evidence.

## Implemented contract

- Stable instance ID: `canvas:<encoded ownerId>:<encoded canvasId>:<encoded local identity>`. `baseAgentId` identifies the fleet source; `canvasId` and `canvasOwnerId` identify scope. Copies can share a base agent without sharing an instance. Canvas rename retains IDs.
- Visible canvas name/ID tags and editor scope identify the association.
- UI copy, name, role, reparent and removal affect the local draft only; explicit save persists it. Parent removal detaches local children and removes incident graph edges. Save/load and whole-canvas deletion stay scoped.
- `POST /api/design-flows` saves the draft with canonical instance IDs. `PATCH /api/design-flows/agents` accepts `{ownerId, canvasId, instanceId, changes: {name, role, parentId}}`; `DELETE` on that path removes the specified local instance.
- `POST /api/hierarchy` remains an explicit global fleet operation, rejecting scoped IDs, scoped parents and canvas markers. Canvas editing does not edit the source fleet or another canvas.
- Version-1 configs normalize deterministically in memory; original files remain unchanged until explicit save writes version 2. External unscoped legacy parents become `externalParentId`, not active global links. Extension data and metadata are retained.
- Invalid, duplicate, cyclic, wrong-scope or unsupported configs produce explicit errors rather than silent overwrite.

Reviewed implementation evidence: [README](../../../README.md), [shared normalizer](../../../command-center-state.mjs), [server](../../../agent-command-server.mjs), [UI](../../../agent-command-center.html). Server validation precedes directory creation and persistence.

## Defects and historical states

### CAI-001 — medium; Developer; fixed and independently retested

Initial reproduction: create `ceo/shared-id` and `secretary/shared-id`; save the CEO flow with valid local agents but `canvas.hierarchy=[{id:"canvas:secretary:shared-id:developer",parentId:null}]`. Expected HTTP 400/no mutation; actual HTTP 201 and subsequent GET persisted the foreign hierarchy record. Initial independent supplement: 8 passed, 1 failed; acceptance withheld. No cross-canvas/global agent mutation was observed in that report.

Root cause: hierarchy localization preserved IDs absent from the local map; graph endpoint extension references also bypassed normalization. Developer changed `command-center-state.mjs`, `command-center-state.test.mjs`, and `agent-command-server.test.mjs` for the fix:

- Require hierarchy IDs to belong to local agents; validate owner/canvas markers, parent references, duplicates and cycles.
- Validate/localize endpoints in `edges`, `links` and `connections` through the same local namespace.
- Reject foreign/missing scoped references, including scoped `externalParentId`; preserve legitimate unscoped legacy external parents and metadata.

Retest: **29 rejected API cases**, including invalid new-save/no-directory coverage. Config and definition bytes, loaded flows, fleet state and events remained unchanged. This count is coverage inside the server test, not 29 extra reporting units. [No-mutation regression](../../../agent-command-server.test.mjs); [normalizer regression](../../../command-center-state.test.mjs).

### CAI-CONFIG-002 — low; pre-existing, out of scope

Test Specialist reported missing `.github/prompts/develop.prompt.md` and `.github/prompts/full-smoke-test.prompt.md`. Platform Manager classified this as existing customization debt; no customization edits authorized or made here. Follow-up owner: Platform Manager to route remediation and verify resolution separately. Missing paths were reported in reviewed event evidence, not independently opened by Documentation Analyst.

## Validation evidence

Results below are Test Specialist/Developer returned evidence and coordinator input, not commands rerun by Documentation Analyst. Source test code and relevant persisted history were read; raw runner transcripts were not available in this session.

| Command | Final reported result |
| --- | --- |
| `node tests/canvas-isolation.acceptance.mjs` | 9/9 supplemental checks passed |
| `node --test command-center-state.test.mjs agent-command-server.test.mjs` | 10/10 passed: state 4, server 6 |
| `npm run test:playwright` | All four runners passed |
| Final repeated state/server regression | State 4/4, server 6/6 passed; repeat not counted again |

Total: **9 + 10 + 4 = 23 units**. [Acceptance supplement](../../../tests/canvas-isolation.acceptance.mjs), [browser isolation regression](../../../tests/canvas-agent-isolation.playwright.mjs), [state tests](../../../command-center-state.test.mjs), [server tests](../../../agent-command-server.test.mjs), [runner definitions](../../../package.json).

Four configured runners: `tests/command-center.playwright.mjs`, `tests/canvas-tabs.playwright.mjs`, `tests/token-utilization.playwright.mjs`, `tests/canvas-agent-isolation.playwright.mjs`. Runner definitions were read; individual source review here covered the isolation runner and acceptance supplement, not every runner.

Coverage includes two canvases sharing a base agent; owner separation; stable IDs/tags; copy/name/role/reparent/remove/save/reload; unchanged fleet/other canvas; isolated restart; legacy migration without pre-save overwrite; invalid graph rejection; old-backend fallback. All mutations/migration tests used isolated temporary runtimes and data, not user profiles.

Supplemental communication edges: CEO → Secretary; Secretary → Research Analyst; Secretary → Documentation Analyst; Platform Manager → Developer; Test Specialist → Developer. These verify `/api/messages` transport and connector behavior only, **not recipient execution or acknowledgment**.

## Same-request handoffs and event reconciliation

All task evidence below uses `canvas-agent-isolation-20261017-001`. Evidence: [persisted command-center history](../../../agent-events.json), inspected through final available event `b580f2af-fdaa-46ed-8821-1b8388c175d1` at `2026-10-17T05:53:01.775Z`.

| Stage / actual owner | Acknowledgment / returned evidence | State |
| --- | --- | --- |
| Implementation / Developer | Ack `05b12ca6-aa7b-4980-b2f5-27cd5fe499e5`; return `dde69660-b6a0-4e42-9d39-09c2bffc9e2f`; coordinator receipt `c121b060-23da-4a8d-81d5-bd8d7fe6000c` | Completed, then idle; independent acceptance initially pending |
| Initial acceptance / Test Specialist | Ack `f0697d0b-2797-4c94-ab1a-42fcd5dd6181`; defect/result `0c1f9636-a381-484c-a80b-4d9d2935c075` | Acceptance withheld; terminal stale `a805bce7-e997-4f86-b45e-f69e2e4b7f6c` |
| CAI-001 fix / Developer | Coordinator routing `b680d3dc-e953-4a83-8ee4-cabcb1a21b9b`; ack `45582193-ab68-4af7-afa9-605fbf35e600`; return `9431d52e-a756-446b-b46b-bfdc924be4a6` | Bounded fix finished; idle `69ad7840-6e82-442d-9060-aa3803ebaf56`, independent retest pending at that time |
| Independent retest / Test Specialist | Ack `d3ea5638-7795-4c56-ba56-8dab21b01497`; accepted result `a3e95c2e-2834-4ad2-94fd-c12907e193dd` (duplicate `5327503d-0f0a-4e29-a05d-d4838788e525` counted once) | Completed `97872a75-4cb1-44aa-8dc6-3af076ea3a6d`, then idle |
| Documentation / Documentation Analyst | Coordinator message `76a49ed9-c41c-409e-922b-ddf058254522`; actual current caller task and same-request acknowledgment in this session | Wiki record and MOC completed; acknowledgment/result returned for relay, not API-published |

Messages alone do not prove invocation. Persisted prompts, recipient acknowledgments, results and terminal states support the observed sequence; this session has no invocation trace establishing a full fleet execution smoke. Initial documentation/logging gap is addressed by this page and its MOC link; other full-smoke execution gaps are not thereby cleared.

Lifecycle limitations preserved: coordinator request became stale at `3e39cd3b-c124-4be5-9b77-be78d4b9a2e2`; later coordinator heartbeats carried null request IDs and stale status. Final available coordinator event remains stale; no parent completion is inferred. Developer reported invalid `active` lifecycle status and an initial malformed message payload, corrected before successful reporting; neither is evidence of successful delivery.

For the 2026-10-17 documentation session, live API reads/posts were unavailable through its callable tools. Persisted events were compared with existing workflow/MOC pages; no prior canvas-isolation entry existed. That entry filled the scoped documentation gap only. Latest live `/api/events` / `/api/state` freshness and `/api/messages` delivery remained for that task's coordinator relay/verification; organization-wide documentation currency was not claimed.

## Activation and remaining risks — state as of 2026-10-17

- Live server deliberately **not restarted**. Reported existing backend returns HTTP 404 for `/command-center-state.mjs`; new dashboard fallback stays readable but blocks canvas edits/persistence with an approved-restart notice and no writes.
- Platform Manager must obtain/coordinate approved restart separately. User must refresh after activation; validate the module route and canvas behavior afterward. No activation performed by this documentation task.
- Malformed pre-existing scoped configs fail validation rather than automatic repair; invalid configs can block that owner's list while originals remain retained.
- Whole-canvas saves remain last-writer-wins; no optimistic concurrency added.
- No user-data migration, customization change, delegation, runtime change, commit or push performed here. Unrelated profile/drawio work remains outside scope.
- Coordinator must receive this documentation result and validate the linked record before closing the parent. Documentation terminal: **completed for relay**; live lifecycle/message publication unverified.

## Final runtime acceptance — 2026-10-19; documented 2026-10-20

Documentation assignment acknowledged: requestId `b52b7f85-6b8e-49c5-8b09-30e132a495e2`, taskId `canvas-repair-final-record`; owner `documentation-analyst`. Platform Manager assignment message `10bbd6e5-e469-49e1-a812-40411789e185`; Documentation Analyst acknowledgment event `a02980af-66a1-48f4-b3c4-8dc946697619`. The independently completed Tester subtask is `canvas-final-runtime-acceptance` under the same requestId. The tester's supplied result is **TESTING PASSED: 17 technical groups PASS, 0 FAIL, 0 technically BLOCKED**. The separate documentation/MOC completion gate was pending at the time of that return and is addressed by this entry and its links; final docs/live recheck and Platform Manager parent closure remain for the next owner.

### Tested artifact and hashes

This was bounded local working-tree acceptance, not acceptance of repository HEAD: branch `feature/3-agent-promotion-fleet-expansion`; HEAD metadata `7cb23c35514ff4ce765e6ab86ec6d9954e32505f`; the tested artifact was the dirty working-tree bytes. At Tester completion, all **210/210** entries in the before/after manifest matched. Manifest SHA-256: `b4554daa9efa494bbb831b0bc983bda2617e8cdf37cc17753d9adaf7524ad4a0`. The supplied manifest itself is outside the repository at `C:/Users/user/AppData/Local/Temp/stoiq-b52b7f85-tested-hashes.json`; do not treat that temporary file as a durable repository artifact.

| Tested working-tree file | SHA-256 |
| --- | --- |
| `agent-command-center.html` | `a5c3d1a913870652e87d4319e5da27225bcc4f67dd85ecc6df4136372c23ca73` |
| `agent-command-server.mjs` | `d60c1089890f826d9b67c0494e4a425917314c8d345bb0fe06a4c93b748e9b92` |
| `package.json` | `21a1a8b0bc951fb6cf2eeba750cd9d852ede84edea37beeeac33674e455a60b0` |

The tester additionally confirmed the live root response bytes matched the HTML hash. Any changed runtime/test/configuration bytes invalidate this hash-scoped result. Repository test sources below are durable traceability; raw execution transcripts and the full 210-entry manifest are temporary evidence, not retained wiki sources.

After this documentation task's authorized edits, Documentation Analyst rechecked all 210 current manifest paths: **207/210 hashes still match**; the only differences are the three wiki pages listed below, intentionally changed to record the result. Current `agent-command-center.html`, `agent-command-server.mjs`, and `package.json` hashes above still match. This post-documentation hash check is not a rerun of the tester's runtime acceptance; final Tester docs/live recheck remains pending.

### Acceptance coverage and durable test sources

| Area | Independent reported result | Repository trace |
| --- | --- | --- |
| Aggregate runtime/test checks | `npm test` exit 0; 49 Node tests and 12 browser/acceptance scripts | [package scripts](../../../package.json), [server tests](../../../agent-command-server.test.mjs), [command-center browser test](../../../tests/command-center.playwright.mjs) |
| Startup, API, hierarchy, isolation, and restart persistence | Isolated acceptance 9/9; 14 unique live agent IDs with valid parent links; Developer under Lead Developer; Research Analyst and Documentation Analyst under Secretary; strict cross-canvas status, event, and message noninterference across populated isolated fixtures; isolated restart persistence | [isolation acceptance](../../../tests/canvas-isolation.acceptance.mjs), [server tests](../../../agent-command-server.test.mjs), [state tests](../../../command-center-state.test.mjs) |
| Personas | 51 assertions; unique fictional names and local portraits; no image elements; explicit persona fields remain hidden from public display and persist server-side across two browser contexts, reload, and isolated server restart. This supersedes the earlier browser-local-only persistence limitation for the tested runtime. | [persona persistence test](../../../tests/canvas-persona-persistence.playwright.mjs) |
| Populated canvas and immediate geometry | 232 tab assertions using two populated isolated fixtures; immediate and next-frame node/hierarchy/communication counts 3/2/1 | [canvas tabs test](../../../tests/canvas-tabs.playwright.mjs) |
| Connector movement and terminal controls | 12 painted-motion cases across 28 instance IDs: short and long arrows move both directions while labels stay painted; idle/completed/stale remove path/animation; reduced-motion holds still and restores; resize and canvas switch remain scoped | [connector motion test](../../../tests/canvas-connector-motion.playwright.mjs), [communication flow test](../../../tests/communication-flow.playwright.mjs), [navigation test](../../../tests/communication-navigation.playwright.mjs) |
| Reporting behavior | 47 reporting-helper checks, including mocked transport failure, lifecycle/verdict separation, and ID/UTF-8 preservation; actual truthful intake/working/heartbeat reports returned successfully | [reporting helper](../../../.github/skills/code-develop-loop/scripts/Test-LoopReport.ps1) |
| Live safety | Read-only browser; no write attempts or page errors; populated real canvas remained at 14 agents and the real second canvas remained empty; before/after persisted canvas responses matched | [tab/isolation tests](../../../tests/canvas-tabs.playwright.mjs), [isolation acceptance](../../../tests/canvas-isolation.acceptance.mjs) |

The Platform Manager's persisted command-center returns record restarting the verified listener to activate the repaired backend and then confirming responsive health; the Tester independently read 14 persisted personas afterward (`agent-events.json` events `54a19b36-4a99-43ca-8ba8-12d2338f3811`, `941e7ccc-b153-49af-a572-a708e1a2abc1`, `efc7d9a2-c234-4b8a-9cd5-450084e3aa24`). This supersedes the earlier “not restarted” state for activation only. Browser fixtures were populated isolated fixtures. The user's real second canvas was empty and was read-only/untouched; no persona names or records are copied into this page.

### Defect loops and same-request event route

- The initial current-tree retest found one reproducible P2 painted short-edge motion defect after persona/persistence and standard-suite checks passed. Developer implemented the bounded short-edge motion correction; follow-up reproduced and fixed an immediate connector-geometry timing race. Final targeted tabs (232), painted motion (12), persona (51), and isolation (9) checks passed, followed by the full independent aggregate. The earlier failing result remains historical and is superseded **only for the tested artifact hashes above**.
- The bounded repair also resolved blocking application/test merge-conflict remnants and corrected hierarchy mapping/parent links. Acceptance covered cross-canvas status, event and message separation and canonical hierarchy. This does not certify unrelated dirty worktree files.
- Actual same-request event records in `agent-events.json`: Development Manager intake `992df9f7-6975-4fd2-a722-18b441835cb4`; Lead Developer intake `f6ed30f2-4bb2-4c8e-a950-067dc5af9afd`; Developer acknowledgment `48588843-8a6d-4ee5-b00a-f3cd4f29aa3b`; Developer returned implementation evidence `9e4f67be-3eff-49eb-a300-1071d768a0f7`; Test Specialist assignment acknowledgment `234d3d6f-c1b6-4913-9557-10988a1013ac` (prompt) / `41574969-c828-454b-9f6e-152ae69a1b59` (request); Test Specialist final return `82665a22-ab5e-4c8f-bcab-6e1f7b34530d`. The Tester result explicitly reports bounded technical acceptance, not full-fleet execution or release sign-off.
- The actual defect cycles and synthetic communication-edge tests do **not** establish full Secretary → Research Analyst → Secretary or Secretary → Documentation Analyst → coordinator business execution. No comprehensive fleet smoke is claimed.

### Limits and release state

No commit, PR, CI, merge, release publication, or SHA-specific release approval/sign-off is evidenced. `7cb23c35514ff4ce765e6ab86ec6d9954e32505f` is HEAD metadata only, not the accepted dirty worktree candidate SHA. This local technical result does not meet a release gate. The parent still needs the Test Specialist's requested post-documentation/live recheck and Platform Manager review/closure. Unrelated dirty customization changes remain uncertified.

This page is linked from [[Fleet Coordination]] and [[Agent Fleet]]. Documentation Analyst completed the task through the live reporting helper (request event `d4aa6510-e468-4266-9ae3-2dcb6b2b52d7`) and returned paths, validation, and gaps to Platform Manager via message `0e79afdd-d88b-4d15-aa84-c9e1e9b10169`. Final Test Specialist docs/live recheck and Platform Manager parent closure remain pending.

## 2026-10-18 local repair — request `canvas-20261018-111552`

Platform Manager authorized a local app repair after reports of a blank agent canvas and missing configured agents. Developer owned implementation (`canvas-fix`, return event `35fd25fa-5c88-4b70-af62-1099f02731a2`); Test Specialist owned validation and retest (`canvas-validation`, `canvas-svg-retest`; final return `f700ba98-9d92-4b47-8429-41ad1122224c`). This is a local worktree result, not publication or merge approval.

Developer repaired unresolved merge remnants, misplaced markup and duplicate module functions that blocked frontend parsing/initialization in `agent-command-center.html`; reconciled server imports/routes in `agent-command-server.mjs`. Initial regressions covered `tests/canvas-tabs.playwright.mjs` and `tests/custom-agent-navigation.playwright.mjs`. Independent testing exposed hidden-canvas geometry producing invalid `NaN` SVG paths during active communication and Design navigation. Developer deferred hidden drawing and skipped coincident centers; added `tests/communication-navigation.playwright.mjs`. Tester added timing waits in `tests/communication-flow.playwright.mjs`.

Changed application/test paths reported in the same-request developer returns: `agent-command-center.html`, `agent-command-server.mjs`, `tests/canvas-tabs.playwright.mjs`, `tests/custom-agent-navigation.playwright.mjs`, `tests/communication-navigation.playwright.mjs`, and `tests/communication-flow.playwright.mjs`.

### Validation and acceptance boundary

Final independent focused retest: **PASS** for all three commands:

- `node tests/communication-navigation.playwright.mjs`
- `node tests/canvas-tabs.playwright.mjs`
- `node tests/communication-flow.playwright.mjs`

Tester reports live and isolated views with 8 canvas agents, 8 sidebar agents and 8 fleet agents; CEO root present; no invalid SVG paths. Fresh-source runs had no page/console errors. Active communication, tabs, resize, SSE and reload passed. The live older server still had Design resource errors from its stale `/api/custom-agent-design` 404; isolated fresh-source endpoint returned 200. Shared PID 14472 was not restarted.

Earlier reported checks: `node tests/full-smoke-test.mjs` passed its technical matrix twice plus Developer smoke; `node --test command-center-state.test.mjs custom-agent-import.test.mjs agent-command-server.test.mjs` passed 16/16; loops API tests passed 2/2; targeted UI scripts passed. These earlier results are reported history, not a claim that this documentation task reran them or that the final focused retest was a full fleet/npm acceptance.

Broader npm acceptance remains unavailable: pre-existing `package.json` conflict markers cause `npm` `EJSONPARSE`; `tests/command-center.playwright.mjs` has duplicate `mkdtempSync`; `.github/wiki` conflict markers remain. These were not changed or resolved. `profiles/custom-agent-design.json` is absent; saved custom-agent drafts cannot be verified against the stale 404 endpoint. No evidence establishes lost drafts. Existing shared process was preserved.

The repair remains uncommitted local work. No commit, push, install, server restart or external change occurred. The coordinator accepts the local tested worktree repair; no merge/publication authorization was requested or granted. Full fleet acceptance and saved-draft verification remain unclaimed.

### Traceability and documentation link

The live `/api/messages` acknowledgment and same-request Developer, Tester and coordinator messages were reconciled against persisted `agent-events.json`: assignment `fe13fd13-35ca-4385-9778-419ab27e67f4`, Developer repair `35fd25fa-5c88-4b70-af62-1099f02731a2`, SVG fix `e549f2ac-66b0-4df4-993a-9728dfa8ea7f`, Tester final retest `f700ba98-9d92-4b47-8429-41ad1122224c`, and coordinator acceptance `65a1472a-58a9-4aaa-ac1f-6cfa06677e23`. Documentation acknowledgment: `93ca5467-58f6-40bc-b944-e33789c00fe2`.

This page remains linked from `Brain/wiki/index/Workflows.md` (`[[Canvas Agent Isolation - 2026-10-17]]`). That MOC contains pre-existing merge markers; they were left untouched. No other wiki or source document was changed.
