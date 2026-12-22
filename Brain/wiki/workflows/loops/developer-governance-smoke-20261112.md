---
title: "Developer governance deployment-guard smoke follow-up"
type: workflow-run
source_paths:
  - "docs/STOIQ_Development_Agent_Governance.md"
  - ".github/instructions/branch-release-policy.instructions.md"
  - ".github/skills/code-develop-loop/SKILL.md"
  - ".github/agents/development-manager.agent.md"
  - ".github/agents/lead-developer.agent.md"
  - ".github/skills/full-smoke-test/SKILL.md"
  - ".github/prompts/full-smoke-test.prompt.md"
  - "agent-events.json"
related:
  - "[[Code Develop Loop]]"
  - "[[Fleet Coordination]]"
  - "[[Branch and Release Policy Decision - 2026-10-19]]"
  - "[[Workflows]]"
status: blocked
created: 2026-11-12
updated: 2026-11-12
supersedes: []
superseded_by: []
---

# Developer governance deployment-guard smoke follow-up

## Assignment and source

- Date: 2026-11-12. Coordinator: Platform Manager (`platform-manager`). Documentation owner: Documentation Analyst (`documentation-analyst`).
- Parent requestId `e43c29d5-b6b2-4bdd-a278-1257b5317034`; documentation taskId `governance-doc-record-05`; initial Test Specialist taskId `governance-full-smoke-03`.
- Source governance document: [STOIQ Development Agent Governance](../../../../docs/STOIQ_Development_Agent_Governance.md). Source kept unchanged. This record tracks the smoke finding and customization fix; it does not certify every source-document rule as implemented.
- Current branch `feature/3-agent-promotion-fleet-expansion`; HEAD `b56e54c35d52dc4a268a826bb3fd5cf50141bb7c` is metadata only. The smoke scope was a dirty worktree, not a stable tested commit.

## Initial smoke: failed

Test Specialist returned **TESTING FAILED: 3 PASS / 1 FAIL / 8 BLOCKED / 0 N/A (12 rows)**. The corrected count and verdict are in event `7e89e717-159a-42bc-9322-fe2c3f48ff69`; final lifecycle event is `c4b12469-70c3-441c-a2d1-01b3a289c0de`, and the detailed attributed report is `e1f36330-0643-48ee-a69f-423a6d00d094` in `agent-events.json`.

- `GOV-LIVECANDIDATE-001` failed: deployment authorization and approved-pipeline guard was missing from the Code Develop Loop skill, Development Manager, and Lead Developer. The finding belonged to customization owner Platform Manager.
- The three reported PASS rows included command-center health/root and live state checks, SSE/browser hierarchy and filter/color checks, and custom-agent-design resource/hash verification. These bounded passes did not make the overall smoke pass.
- Eight rows remained blocked, including stable exact-candidate acceptance, API validation/write-latency, restart persistence, all status transitions, connector-stop behavior, full regression, required live handoffs, and documentation coverage. Test Specialist did not claim merge or release authorization.

## Coordinator fix and current status

Platform Manager fixed the reported guard in these three files; current working-tree text confirms the guard is present:

1. `.github/skills/code-develop-loop/SKILL.md`
2. `.github/agents/development-manager.agent.md`
3. `.github/agents/lead-developer.agent.md`

The rule limits Live Candidate deployment to an authorized merge to `develop`, an existing approved pipeline, and applicable deployment authorization; missing authorization/pipeline means blocked or not run. It is not production release.

The current dirty customization snapshot contains these changed paths:

- `.github/agents/developer-agent-1.agent.md`
- `.github/agents/developer-agent-2.agent.md`
- `.github/agents/developer-agent-3.agent.md`
- `.github/agents/developer.agent.md`
- `.github/agents/development-manager.agent.md`
- `.github/agents/lead-developer.agent.md`
- `.github/agents/senior-developer.agent.md`
- `.github/agents/test-specialist.agent.md`
- `.github/copilot-instructions.md`
- `.github/instructions/branch-release-policy.instructions.md`
- `.github/instructions/development.instructions.md`
- `.github/prompts/code-develop-loop.prompt.md`
- `.github/prompts/develop.prompt.md`
- `.github/skills/code-develop-loop/SKILL.md`
- `.github/skills/development/SKILL.md`

### Retest: bounded rule passed; full smoke blocked

Test Specialist returned **BLOCKED — 2 PASS / 0 FAIL / 9 BLOCKED / 1 NOT APPLICABLE** for `governance-full-smoke-retest-04`. The attributed report is message event `b81b4696-1945-44c4-b98a-2ffe85f84705`; its terminal request event is `23462e6d-9c13-44fc-8eff-a4eb50f76fd8` in `agent-events.json`. This supersedes the earlier *retest pending* status, not the initial failed result. Full-smoke acceptance and release sign-off remain withheld.

- **Bounded deployment guard: PASS.** Tester checked the four specified files for authorized merge to `develop`, Live Candidate, approved pipeline, applicable authorization, and blocked/not-run path. No defect was found in that bounded criterion. Development Manager wording supplies coordination/blocked-path guidance; Developer/Lead guidance also requires startup, health and integration verification.
- **Live health/root and browser load: PASS.** `/health` and `/` returned HTTP 200; Playwright root load returned 200 without failed requests or page errors.
- **Live fleet: PASS.** Read-only state/event endpoints returned 200; 14 canonical agent IDs and all 14 expected parent links matched.
- Other UI and SSE checks were partial only: an SSE initial snapshot arrived, but subsequent event delivery was not tested; UI node count, a read-only State filter, live request-feed snapshot, and no browser errors passed, while distinct status-dot rendering and connector-stop behavior remain unverified. Twenty-five read-only state GETs averaged 20.170 ms (12.095–177.686 ms); required write-latency measurement was not run.
- **Blocked**: lifecycle transitions; API write/validation/unknown-agent/malformed-input paths; subsequent SSE event delivery; persistence after reload/restart; fixture-dependent UI checks; write latency; broad changed customization and wiki coverage; actual Secretary/Research/Documentation and technical-team handoffs; and ordered end-to-end workflow execution.
- No writes or server restart were permitted. Therefore `node tests/full-smoke-test.mjs` and `npm test` were not run: the smoke script writes request/message fixtures and explicitly stops/restarts a test server, contrary to the assignment's mutation/restart restrictions. No package installation or application-state writes occurred.
- Revision boundary remains dirty: branch `feature/3-agent-promotion-fleet-expansion`, HEAD `b56e54c35d52dc4a268a826bb3fd5cf50141bb7c` is metadata only, not the tested bytes; no exact local commit or pushed isolated feature head was tested. Tester reported these current inspected file hashes:
  - `.github/skills/code-develop-loop/SKILL.md`: `3caba391643ec4d1b39110d73374874cf002cd793d5f8f9d965840a248be5ea4`
  - `.github/skills/development/SKILL.md`: `f7260b4b128155f61cb1f5b25b5f0b83ad69bf3e60cccfd5273126eda5843f4e`
  - `.github/agents/development-manager.agent.md`: `4bc78101783946a4073410dcdaa9d629349d8df41e6d1095a73336184ba4f18a`
  - `.github/agents/lead-developer.agent.md`: `651e73cdfc8ded7b2b2f7f5fc82404adfe579b6aa0f27c5ae05156ef46ef5bff`

The report's **1 NOT APPLICABLE** row means no defect-owner handoff was triggered for the bounded guard criterion; it does not mean full-smoke pass. Test Specialist made no release sign-off. The initial `GOV-LIVECANDIDATE-001` failure remains historical evidence, now followed by a bounded pass on current inspected working-tree bytes; broader acceptance is not established.

## Validation and gates

- Documentation Analyst confirmed the three guard texts in the working tree.
- `git diff --check`: **PASS** after the initial record; rerun after this retest update.
- No independent test was run by Documentation Analyst. No commit, PR, merge, tag, release, or publication was made or authorized here.
- Next action: Platform Manager determines/obtains authorization for permitted isolated full validation, including mutation/restart and actual invocation paths, then Test Specialist reports on the resulting stable candidate bytes. Re-test any changed bytes/SHA. Full-smoke acceptance, Tester and Platform Manager release sign-offs, release candidate SHA, merge/publication, release URL, and release notes remain unestablished.
- The source governance document contains legacy `main` branch references; current branch/release guidance remains `.github/instructions/branch-release-policy.instructions.md` and [[Branch and Release Policy Decision - 2026-10-19]]. This bounded smoke record does not reconcile or rewrite the raw source.

## Event and follow-up trace

- `agent-events.json`: initial Test Specialist report `e1f36330-0643-48ee-a69f-423a6d00d094`, correction `7e89e717-159a-42bc-9322-fe2c3f48ff69`, and terminal failed verdict `c4b12469-70c3-441c-a2d1-01b3a289c0de`.
- Live reporting helper recorded Documentation Analyst acknowledgment `cf0e6c70-1469-4013-a3ec-9c3346ef7515` and working status `d69085a3-d8cf-40eb-af69-a0deaac04ae9`.
- Documentation Analyst returned the result to Platform Manager in message `5ebcaf7f-6b0c-49f4-a8e1-9b2717e403c3`; documentation task terminal status is `completed` in event `31504f77-3faf-451d-8b22-a165826597bd`.
- Retest evidence: Test Specialist report `b81b4696-1945-44c4-b98a-2ffe85f84705`; terminal request `23462e6d-9c13-44fc-8eff-a4eb50f76fd8`. Documentation follow-up is `governance-doc-retest-result-06`; record update and MOC link must return to Platform Manager. The parent remains open pending permitted full validation and remaining gates.
- This follow-up was returned to Platform Manager in message `e9ff2801-917a-4482-b8fe-d834a9e5d943`; Documentation Analyst task completion is event `baa6e94c-9894-45ba-a4d1-b5204e0865b9`. The bounded documentation task is complete; the parent remains open.
