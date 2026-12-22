---
title: "Loop Engineering live diagram canvas"
type: issue-specification
status: local-polish-implemented-lead-reviewed-exact-commit-acceptance-blocked-publication-not-authorized
created: 2026-10-19
updated: 2026-10-20
request_id: "f6433143-9142-4e6b-8d89-d6fe0408d07c"
task_id: "diagram-spec"
owner: "documentation-analyst"
coordinator: "platform-manager"
source_paths:
  - "maps/develop code loop flow.drawio"
  - "agent-events.json"
  - ".github/skills/code-develop-loop/SKILL.md"
  - ".github/skills/code-develop-loop/references/issue-specification.md"
  - ".github/skills/code-develop-loop/references/run-record.md"
  - ".github/instructions/agent-fleet.instructions.md"
  - ".github/instructions/branch-release-policy.instructions.md"
  - "agent-command-center.html"
  - "agent-command-server.mjs"
  - "loops-domain.mjs"
  - "loops.html"
  - "package.json"
  - "docs/loop-engineering.md"
  - "tests/loop-engineering-api.test.mjs"
  - "tests/loop-engineering.playwright.mjs"
  - "loop-engineering.mjs"
  - "loop-engineering.html"
  - "loop-engineering.css"
related:
  - "[[Workflows]]"
  - "[[workflows/loops/loop-engineering-canvas-20261019|Loop Engineering diagram canvas run - 2026-10-19]]"
  - "[[workflows/issues/loop-engineering-canvas|Historical Loops workspace specification]]"
  - "[[Branch and Release Policy Decision - 2026-10-19]]"
  - "[../../../../docs/loop-engineering.md|Loop Engineering implementation guide]"
---

# Loop Engineering live diagram canvas

## Title, type and labels

- **Title:** Add a live, read-only Loop Engineering diagram page.
- **Type:** Feature.
- **Proposed labels:** `enhancement`, `ui`, `backend`; GitHub label availability is unverified and labels are not applied.
- **Request / task:** `f6433143-9142-4e6b-8d89-d6fe0408d07c` / `diagram-spec`.
- **Run:** [[workflows/loops/loop-engineering-canvas-20261019|Loop Engineering diagram canvas run - 2026-10-19]].
- **Research revision:** `event-mapping-r2`; Research Analyst return `agent-events.json`, event `6bb62a14-f1ff-4aee-b2b5-6cfc21244f22`, 2026-10-19T09:56:42.462Z.
- **Final operational approval:** Platform Manager's `APPROVED`, 2026-10-19, `agent-events.json`, event `66bcb494-dfdc-4aaa-bb13-a719de1481b2`, 2026-10-19T09:57:11.501Z. User also authorized resolving the existing package manifest conflict and extending current work in place while preserving unrelated edits. This approves scoped local implementation, not Git/GitHub publication.
- **Related older work:** [[workflows/issues/loop-engineering-canvas|Historical Loops workspace specification]] covers the separate 12-stage executor-management workspace. It remains unchanged and does not govern this diagram page.

## Summary and background

Add a new **Loop Engineering** left-menu entry and page that renders the live hierarchical source diagram `maps/develop code loop flow.drawio`. The inspected source has 94 vertex cells, 45 connectors, and five connectors with an open endpoint. Preserve IDs, labels, geometry, waypoints, arrowheads, styles and dangling endpoints faithfully; do not infer missing endpoints. The user-approved visual states are processing yellow, success green, human-input blue pulse, blocked amber and failure red. Directional and bidirectional edges use animated dashed flow where motion is enabled; the active process node receives an outline.

The existing `loops.html` is a separate 12-stage management page. Keep it and its behavior intact. Backend state comes from VS Code-reported progression and human decisions. The browser page is a read-only view: no execution, decision, retry, dispatch, approval or other action controls, and no new executor.

Keep each canvas, loop and run independently scoped. Extend existing authenticated persistence/API conventions and existing run storage; do not use global fleet status or the command-center global `/events` stream as diagram evidence. Diagram-specific events must be validated against IDs from the fixed source diagram, including node/edge identity, direction, ordering and idempotent retries. Read-only polling or a correctly scoped existing transport may update the page. Avoid new dependencies.

**In scope:** sidebar/page rendering; faithful source diagram mapping; state styling and reduced-motion behavior; isolated canvas/loop/run persistence; authenticated VS Code event reporting and read-only observation; focused tests and regressions; implementation documentation at `docs/loop-engineering.md`.

**Out of scope:** autonomous code execution, a new executor/runner, frontend execution or decision controls, changing the existing 12-stage page, global fleet-status attribution, changing unrelated agents/flows, new dependencies, retention-policy changes, GitHub issue creation, branch changes, commit, push, PR, merge, release, tag, or publication.

## Acceptance criteria

**Original local acceptance result:** all ten original criteria were exercised in the delivered local build. AC-11 and AC-12 below were added in the 2026-10-20 follow-ups. The connector-routing follow-up below adds a bounded visual-acceptance clarification. Evidence and scope limits are in the linked run record; checked criteria do not claim exact-SHA formal acceptance, full smoke, CI or publication.

- [x] **AC-01 — Navigation and page separation:** A new Loop Engineering left-menu entry opens the new diagram page and survives reload. Existing Overview, Administration and `loops.html` navigation and behavior continue to work. Desktop/mobile layouts keep the diagram and controls legible without overlap.
- [x] **AC-02 — Faithful diagram:** Render source vertices, labels and connectors from `maps/develop code loop flow.drawio`, including open-endpoint semantics. Preserve source IDs, raw geometry/provenance, endpoint pairs, edge directions, bidirectional arrowheads, labels and visual relationships. Rendered connector routes may be projected to improve legibility only within AC-13; do not move nodes, fabricate endpoints or silently omit source elements. The explicit rendered-view annotation exception is AC-11.
- [x] **AC-03 — Truthful live states and edges:** Backend-reported processing, success, human-input, blocked and failure states visibly map to yellow, green, blue pulse, amber and red respectively. Active process node outline and animated dashed directional/bidirectional edges reflect only observed scoped events; idle/unobserved nodes do not appear active. Include text/icon/accessible state indication so color is not the only signal.
- [x] **AC-04 — Motion accessibility:** Honor `prefers-reduced-motion` and provide a non-animated but equally legible state/edge representation. Pulses and flow animation stop when reduced motion is requested; state labels and directional meaning remain.
- [x] **AC-05 — VS Code reporting, read-only browser:** VS Code/backend can report progression and human decisions using the existing authentication boundary. The browser exposes no control that executes, decides, submits a human decision, retries, dispatches or advances work. Selecting, viewing or refreshing the diagram is read-only.
- [x] **AC-06 — Instance isolation:** Persist and retrieve diagram observations by the complete `(ownerId, canvasId, loopId, runId)` scope. Two canvases, loops or runs with identical node/edge IDs cannot observe or mutate one another's records. Reject missing/foreign scope before writes and reads. Reload and server restart retain the correct run's history.
- [x] **AC-07 — Event validation and integrity:** Accept only known source diagram node/edge IDs and valid event types, directions and transitions. Enforce documented event ordering and idempotent retry behavior; duplicate retries do not duplicate or regress state. Reject unknown IDs, invalid direction/order, malformed payloads and foreign-scope events without mutation. Preserve raw source diagram unchanged.
- [x] **AC-08 — Safe observation transport:** Diagram polling or another scoped read transport returns only the authorized canvas/loop/run data and cannot leak global fleet status or unrelated runs. Do not attribute the global `/events` stream to diagram state. Reconnection/repeated polling does not regress a newer state.
- [x] **AC-09 — Compatibility and tests:** Focused unit/API/browser tests cover diagram fidelity, navigation, each state/color, arrow direction, reduced motion, read-only behavior, event validation/order/idempotency, persistence and cross-scope denial. Relevant existing command-center, canvas isolation, Loop API/UI and package test suites pass; resolve `package.json` merge markers by preserving the union of both sides' scripts and test coverage. No unrelated dirty changes are discarded.
- [x] **AC-10 — Documentation:** After implementation, add/update `docs/loop-engineering.md` with navigation/use, diagram event payloads and scope, state semantics, auth/persistence behavior, limitations, test commands and rollback guidance. Link documentation from the UI or relevant docs index if present.
- [x] **AC-11 — Source annotation projection:** Keep the raw Draw.io source unchanged, but omit note vertices 11, 16, 40, 52 and 57 and their leader edges 12 and 17 from the rendered canvas/activity. Render the workflow as 89 vertices / 43 edges with four open endpoints; do not delete or rewrite source cells. This is the explicit rendered-view exception to AC-02; source fidelity remains required for all other content.
- [x] **AC-12 — Canvas polish and zoom:** Map all 17 process IDs explicitly to display titles without descriptive body text. Use consistent shapes, typography and arrows. Provide visible Zoom out, Zoom in, zoom percentage and Fit diagram to view controls. Fit width and height at desktop/mobile sizes without overflow; preserve manual zoom across updates/source refresh and retain existing animation and isolation behavior.
- [x] **AC-13 — Connector routing and captions:** Tidy rendered connector routes and edge-label placement using curved or straight routes as appropriate, without changing raw source bytes/geometry/provenance, moving/rearranging nodes, or changing the hierarchy, source IDs, endpoint pairs, direction, open-endpoint semantics, branch labels or process flow. Keep rendered captions readable and horizontal. Avoid route intersections with unrelated cards and caption/card or caption/caption collisions; semantic group-boundary crossings and documented intentional in-container segments are not unrelated-card collisions. Record measured route-to-caption bounds and any intentional exceptions in the run evidence.

AC-11 and AC-12 were added from the 2026-10-20 follow-ups. AC-13 records the later user-authorized route/caption polish and clarifies AC-02: retain source geometry/provenance while permitting a clean rendered route projection. Developer checks and Lead review passed on the uncommitted shared working tree; Platform Manager also reported live-browser/screenshot inspection. Test Specialist ran no implementation tests and returned BLOCKED because exact-commit testing requires a commit, which was not authorized. See the linked run record; these checked criteria do not claim independent exact-SHA acceptance.

## Technical approach

- Preserve `maps/develop code loop flow.drawio` as the source of truth for diagram structure and geometry; do not replace it with the unrelated diagram contract referenced by the general Code Develop Loop skill.
- Add a diagram-specific page/view and left-menu navigation, keeping `loops.html` separate. Research identified `agent-command-center.html` as the existing navigation location; implementation owner may choose a small page/module arrangement that fits current architecture.
- Extend the existing `agent-command-server.mjs` auth and API conventions and existing loop persistence in `loops-domain.mjs`. Store diagram-specific event records under the existing run scope; do not widen canonical 12-stage events into a second executor.
- Maintain distinct owner/canvas/loop/run scope through server validation, storage, reads and UI observation. Validate diagram source IDs, event types/directions, order and retry identity before persistence.
- Use scoped read-only polling or an existing transport only if it enforces the same complete scope. Do not use global fleet `/events` snapshots as diagram activity.
- No new dependency or migration is approved. Exact route/payload design remains for the Lead Developer, within these constraints. Implementation docs must wait until actual payloads and behavior are established.

## Test plan

| Criterion | Checks | Expected evidence |
| --- | --- | --- |
| AC-01–02 | Browser test for menu/reload/separation; source-to-render fixture/count/ID/source-provenance/endpoint/direction/label comparison | Source identity and topology preserved; documented annotation/route projection only; open-endpoint semantics preserved; existing pages still usable |
| AC-03–04 | Unit/browser state styles, active outline, directed and bidirectional animation; reduced-motion browser context | Five correct state mappings; no false activity; motion suppressed while meaning remains accessible |
| AC-05 | API reporting tests and browser control audit | Authorized backend event observed; no browser action/decision requests or execution controls |
| AC-06–08 | API tests for two owners/canvases/loops/runs, invalid scope, restart/reload, ordering, duplicate retry, polling isolation and global-event exclusion | Exact scope persists; invalid/duplicate/out-of-order events are safely rejected/ignored per contract; no cross-scope leakage or regression |
| AC-09 | Focused tests plus existing affected suites and resolved manifest test scripts | Commands, exit codes and test counts recorded; unrelated existing changes remain untouched |
| AC-10 | Documentation review against implemented payloads, auth, limitations and rollback | `docs/loop-engineering.md` matches shipped behavior and has a navigation link |

Run focused tests selected by the Lead Developer, then relevant existing regression suites including package JSON parsing and configured test scripts. Record exact commands and actual outputs. No application tests were run as part of this documentation-only task.

## Branch and review plan (intake plan; see current delivery status below)

- **Repository:** `ictnet-solutions/stoiq`.
- **Current working context:** branch `feature/3-agent-promotion-fleet-expansion`, working-tree HEAD `7cb23c35514ff4ce765e6ab86ec6d9954e32505f`; worktree was already dirty at intake. This is context only, not an approved feature base or release candidate.
- **Source branch:** `develop`. Its branch-point SHA was not verified and must be recorded by the implementation coordinator before creating any new feature branch.
- **Proposed feature branch:** `feature/<issue-number>-loop-engineering-diagram` (issue number unavailable because issue creation is not authorized).
- **Feature PR target:** `develop`, only after independent exact-head Test Specialist sign-off and separately authorized publication.
- **Issue / branch / PR:** no GitHub issue created; no feature branch created or switched; no PR opened.
- **Review:** Lead Developer technical review; independent Test Specialist acceptance at the exact implementation SHA; required CI and repository reviews must be verified.
- **Authorization:** local specification and implementation planning only. No GitHub issue, branch creation/switch, commit, push, PR, merge, issue closure, release or cleanup is authorized by this task. No external write or publication is claimed.
- **Release:** not applicable to this authorized local specification task. No release candidate SHA, full smoke result, Tester release sign-off, Platform Manager release-readiness sign-off, release PR, verified merge SHA, tag, release URL or release notes exist for this task. Future release must follow [[Branch and Release Policy Decision - 2026-10-19]].

## Risks, dependencies and rollback

- **Scope/data leakage:** incomplete scope can expose another run's state. Enforce full owner/canvas/loop/run scope at every API, persistence and display boundary; test foreign references.
- **False execution claim:** animated UI can imply work occurred. Animate only actual backend observations; show unknown/idle truthfully; keep browser read-only and use no executor.
- **Diagram drift:** generated approximations can lose edge paths or open endpoints. Compare source IDs/geometry and retain dangling connectors exactly; source remains unchanged.
- **Existing dirty work:** overlapping code and package edits already exist. Extend approved work in place and preserve all unrelated edits; resolve manifest markers by merging both script sets, not choosing one side.
- **Rollback:** implementation owner reverts only reviewed feature-specific app/API/test/docs changes with authorization. Do not remove source diagram, existing loop records or unrelated dirty files. Documentation Analyst reverses only this specification/run/MOC additions if requested.

## Documentation and follow-up

- Implemented behavior and payload contract are documented in [the implementation guide](../../../../docs/loop-engineering.md); the guide was reviewed for source, route, scope, polling, auth, persistence, tests and rollback traceability, not rewritten by Documentation Analyst.
- Local implementation and independent checks are recorded in [[workflows/loops/loop-engineering-canvas-20261019|the linked run record]]. No GitHub issue, branch, commit, PR or publication was authorized or performed.
- Exact-commit acceptance, CI, remote persistence and merge/release remain unverified or unauthorized. Platform Manager owns any next governance/publication decision; no further implementation is required for this documentation task.

## Delivery status (2026-10-19)

- **Local result:** implementation and requested corrections are present in the existing worktree. Independent Test Specialist `diagram-acceptance` checks and `diagram-defect-retest` passed within their stated scopes; details, limits and attribution are in the run record.
- **Source preservation:** `maps/develop code loop flow.drawio` remains unchanged; recorded SHA-256 is `7142D9F56451AF646E1EB4BD263E3D32716EFC18DEFED4E781B1877C89B50BB9`.
- **Guide:** `docs/loop-engineering.md` exists and documents observed behavior, exact scope/event contract, auth and persistence, polling, test commands and rollback.
- **Working context:** branch `feature/3-agent-promotion-fleet-expansion`, HEAD `7cb23c35514ff4ce765e6ab86ec6d9954e32505f`; this is the dirty working branch/head, not a feature acceptance commit. Implementation files remain uncommitted/untracked. No branch was created or switched.
- **Acceptance:** the local feature criteria were exercised by the listed focused and regression checks. This does not establish a formal exact-SHA verdict. Tester explicitly blocked exact-commit acceptance because the files are uncommitted/untracked.
- **Publication:** source branch SHA and source-to-feature branch relationship are not verified. The proposed `feature/<issue-number>-loop-engineering-diagram` name remains uncreated; no issue number exists. Feature PR target remains `develop`. No CI, PR, merge, tag, release URL or release notes are claimed. Full smoke and release sign-offs were not run/recorded for a candidate SHA.
- **Boundary:** this delivers a read-only observation bridge; VS Code producers/operators still perform tasks and make decisions. No autonomous executor or depicted external loop execution was added or completed.

## Follow-up delivery status (2026-10-20)

- **Result:** the previously queued annotation projection and presentation/zoom polish are now implemented locally. Detailed paths, test results, parent live check and remaining gates are in the linked run record.
- **Source:** unchanged at SHA-256 `7142D9F56451AF646E1EB4BD263E3D32716EFC18DEFED4E781B1877C89B50BB9`; source counts remain 94 vertices / 45 edges. The visible workflow projection is 89 vertices / 43 edges / four open endpoints.
- **Acceptance limit:** Developer and Lead local checks/review passed; Test Specialist exact-commit acceptance remains BLOCKED and no implementation commit SHA exists. No full smoke, branch/PR/merge or release approval/publication is claimed.

## Follow-up visual style clarification (2026-10-20)

For request `f8630417-9917-40de-8943-dbc4d98aefc7`, task `consistent-design-record`, the existing AC-12 visual-consistency requirement is clarified, not replaced: use the Agent Design canvas' pale `#fbfcfe` stage, 24px `#eef2f6` square grid, white square cards with `#d5dee8` borders and `4px 12px #183b5b10` shadow, Inter/system typography with `#172b4d` text and `#147d78` accent, and muted `#b9c8d8` solid 2px idle connectors. Animate directional SVG textPath chevrons only while a scoped edge is observed processing; support forward, reverse and simultaneous directions. Idle, success, blocked, failed and human-input edges remain static. Human-input nodes retain a blue pulse; reduced-motion shows a static active cue. Keep source hierarchy, geometry, connectivity, branch labels and flow unchanged; do not modify Agent Design.

This clarification is locally implemented and visually/DOM checked by Platform Manager; Developer and Lead reported `npm run test:diagram` PASS (API 1/1, 23 browser groups) and syntax/whitespace PASS. These are not independent Test Specialist exact-SHA acceptance. Actual paths, screenshots, source digest, count-scope note, local-only limits and missing publication gates are recorded in [[workflows/loops/loop-engineering-canvas-20261019#follow-up-visual-style-clarification-2026-10-20|the linked run record]]. No feature branch, PR, merge, full smoke or release is claimed.

## Follow-up connector routing and caption cleanup (2026-10-20)

For request `47819cc3-627b-4fce-bcd1-dca8574e54b5`, task `connector-cleanup-record`, the user authorized tidying connector lines and labels with curved/straight routing freedom while preserving the actual hierarchy, source topology and flow. AC-13 captures that boundary: route/caption geometry may change in the rendered projection; node layout and raw source bytes do not.

The supplied Developer/Lead results report AC-13 locally satisfied: all 19 direct/child edge-label captions are horizontal and at least 12px at fit and 100% zoom; unrelated-card route intersections, caption/card overlaps and caption/caption overlaps are each zero. Maximum caption-to-associated-route distance is 84 units against a 90-unit test bound; the corrected “Fix Pull Request Issues” caption is 8 units from its associated branch route. Thirteen intersections remain only at semantic group boundaries (container membership/terminal), and five measured route segments intentionally run inside the code-development container. These are documented exceptions, not unrelated-card collisions. No node relayout occurred. The source/projection identity and endpoint constraints, measured tests, screenshots and validation attribution are in the linked run record. These local checks are not independent exact-SHA acceptance or publication approval.
