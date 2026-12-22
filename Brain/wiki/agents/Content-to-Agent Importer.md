---
title: "Content-to-Agent Importer"
type: agent
source_paths:
  - ".github/agents/content-to-agent-importer.agent.md"
  - ".github/agents/platform-manager.agent.md"
  - ".github/instructions/agent-fleet.instructions.md"
  - ".github/instructions/company-profile.instructions.md"
  - ".github/prompts/develop.prompt.md"
  - ".github/prompts/full-smoke-test.prompt.md"
  - ".github/skills/full-smoke-test/SKILL.md"
  - "agent-command-server.mjs"
  - "agent-command-center.html"
  - "custom-agent-import.mjs"
  - "custom-agent-import.test.mjs"
  - "tests/custom-agent-navigation.playwright.mjs"
  - "tests/full-smoke-import-test.mjs"
  - "tests/full-smoke-test.mjs"
  - "package.json"
  - "README.md"
  - "Brain/Product Development/agentdesigner.md"
  - "Brain/Product Development/agent importer builder.md"
related:
  - "[[Agent Fleet]]"
  - "[[Workflows]]"
  - "[[Custom Agent Design - 2026-10-16]]"
status: in-progress
created: 2026-10-16
updated: 2026-10-16
agent_id: "content-to-agent-importer"
---

# Content-to-Agent Importer

Company name and goal come from the current generated profile. The goal was unset when this page was reviewed; do not hardcode the company name.

## Role and ownership

Canonical ID: `content-to-agent-importer`. Converts user-selected, accessible source material into proposed agent, skill, or instruction files; defaults to `SKILL.md`.

Platform Manager coordinates and owns customization changes. Its allowlist includes this agent; server discovery assigns it under Platform Manager. Definition permits user/model invocation. Successful invocation and recipient acknowledgment are not established by file presence.

## Inputs, tools, and output

- Source choices include GitHub, YouTube, web article, X, Facebook, LinkedIn, pasted text and documents; choices are not equivalent support. Current backend supports accessible public GitHub/article/web text/HTML, pasted text and supported text documents. Social/video/transcript retrieval and PDF/Office binaries return explicit unsupported errors.
- The importer definition declares web capability, but actual host web capability is guarded and may be unavailable. Verify capability in the active host before any retrieval; never imply inaccessible sources were reviewed. The definition also identifies `read` and `search` for inspecting accessible material.
- Extract role, audience, inputs, workflow, decisions, constraints, outputs, necessary supported tools, and success criteria. Separate evidence from assumptions.
- Return source summary/access limits, blueprint, recommended file type, complete proposed file, tool/approval summary, gaps, and import/activation guidance.
- Review first: no workspace writes/overwrites without explicit authorization and available capability. No credentials, personal information, access-control bypass, or substantial copyrighted reproduction.

## Lifecycle, acceptance, and integration limits

Definition requires prompt-first events, same requestId, canonical agent ID, truthful terminal status, and supported handoffs. A command-center message is not dispatch or acknowledgment. Coordinator-mediated invocation is valid only with a sender assignment, supported actual recipient invocation on the sender's behalf, matching task acknowledgment/result, and returned evidence; see [[Fleet Coordination]].

Current acceptance: Test Specialist returned final independent signoff **PASS** at 09:10 +11:00; full smoke **12 PASS / 0 FAIL / 0 BLOCKED**, no unresolved defects. `IMPORT-VALIDATE-001` and `CC-REPORTING-001` remain independently closed. The earlier 09:01 10/0/2 result is a dated checkpoint superseded by the final review. Platform Manager owns parent closure; see [[Custom Agent Design - 2026-10-16]].

Current `custom-agent-import.mjs` performs bounded public retrieval and deterministic local evidence extraction. This backend path is separate from invoking the registered specialist. Generation defaults to `SKILL.md` with agent/instruction/prompt options; no AI provider or external fact verification. ZIP export includes linked/inherited resources, relative links, tools manifest and configuration after validation. Public retrieval guards were source-reviewed; no third-party retrieval test by this analyst.

Coordinator supplies actual specialist task `importer-agent-fixture`, returning an original skill draft from pasted fixture under `custom-agent-remediation-20261016-001`. Earlier execution events were not present in the observed live event slice: attribution is coordinator-supplied, not independently reconstructed. No UI automatic-agent execution/activation claimed. Designer **Active** does not register a runtime agent. Review exported files, manually install approved content, explicitly activate and test in the target host.

The independently tested workflow completed request → source/decomposition → implementation → independent test → fix/retest → documentation → final Tester result. The Developer → Tester defect loop ran twice through Platform Manager. Final Tester rechecked the five-page documentation set and all 12 matrix rows passed. Current metrics, hashes, artifacts, verified receipt, and remaining limits are recorded in [[Custom Agent Design - 2026-10-16]]. No AI provider, automatic activation, or unsupported source retrieval is claimed; Platform Manager still owns parent closure.

## Documentation task log

2026-10-16 — Owner: Documentation Analyst (`documentation-analyst`); requestId: `custom-agent-design-20261016-001`. Outcome: entity synthesized from available definitions and requirements; linked from [[Agent Fleet]]. Evidence: source paths below and workflow log. Follow-up: Platform Manager supplies actual invocation/acknowledgment evidence; no importer execution claimed. Supersession: none known.

2026-10-16 — Owner: Documentation Analyst (`documentation-analyst`); requestId: `custom-agent-design-20261016-001`; taskId: `documentation-importer-status-004`. Outcome: corrected current state to feature acceptance passed for NAV-001/002/003, ISO-001, and UI-004/005; full smoke blocked/incomplete; importer execution unverified; real agent invocation paths blocked or unverified. Preserved source-staging/no-fetch/no-AI-parsing limits. Evidence: [[Custom Agent Design - 2026-10-16]] and the original source paths below. Follow-up: obtain actual importer execution and resolve blocked invocation edges; details and MOC links in [[Agent Fleet]] and [[Workflows]].

2026-10-16 — Owner: Documentation Analyst (`documentation-analyst`); coordinator/return recipient: Secretary (`secretary`); requestId `custom-agent-remediation-20261016-001`; taskId `remediation-fleet-docs`. Outcome: entity update **COMPLETED**; parent remediation remains **IN PROGRESS**. Evidence: this page and [[Custom Agent Design - 2026-10-16]], sourced from the current assignment. Validation: source paths and local wikilinks checked. Live state/event GETs timed out; no lifecycle/message POST. Follow-up: Developer implementation and independent phase 1 inspection continue; no final tester acceptance/signoff or full-smoke pass.

2026-10-16 — Owner `documentation-analyst`; coordinator `platform-manager`; requestId `custom-agent-remediation-20261016-001`; taskId `remediation-implementation-record`. Outcome: entity update **COMPLETED**; parent **IN REVIEW**, final independent signoff pending. Evidence/validation: current module/README/test excerpts and direct state/events/health/design GETs; prompt/ACK POST 201. Linked workflow records exact evidence and remaining owner. Follow-up: Test Specialist → Platform Manager → final documentation amendment; no full-smoke pass.

### Prior reconciliation — 08:52 +11:00 (superseded)

At that checkpoint, Tester reported **5/6 importer groups passed; IMPORT-VALIDATE-001 OPEN (Medium, Developer owner)** and CC-REPORTING-001 independently **PASS/closed**. The inherited wrong-type validation defect was still open then. The 09:01 independent retest below supersedes that status and closes both defects. Preserve this checkpoint as historical; its scoped regression/isolated-runner and limited handoff observations do not override the final evidence.

### Technical acceptance checkpoint — 09:01 +11:00 (superseded)

Tester reports **6/6** in `node tests/full-smoke-import-test.mjs`, **12 Node + 5 serial Playwright** in `npm test`, and a passing `node tests/full-smoke-test.mjs` after a test-only stale connector assumption correction. `IMPORT-VALIDATE-001` now rejects the exact inherited wrong-type reproduction; `CC-REPORTING-001` passed independent POST-retry verification. Technical acceptance is **PASS; no application defects**. The full matrix is **10 PASS / 0 FAIL / 2 BLOCKED**; only documentation rows 9 and 11 await final Tester recheck. Final parent signoff has **not** yet occurred.

The Tester confirms all nine current source choices exercised, supported public web/article/GitHub retrieval and text/document success, precise unsupported video/social responses, four output formats, ZIP/frontmatter/relative links, isolation and persistence. Runtime restrictions remain: deterministic non-AI generation, no automatic activation, and no social/video/PDF/Office retrieval. Source and run hashes, artifact paths, matrix, latest live event receipt and exact evidence scope are in [[Custom Agent Design - 2026-10-16]].

2026-10-16 — Owner `documentation-analyst`; coordinator `platform-manager`; requestId `custom-agent-remediation-20261016-001`; taskId `remediation-final-test-record`. Outcome: importer entity refreshed to reflect both independently closed defects and the technical PASS; parent final signoff remains pending the documentation-only rows 9/11 Tester recheck. Evidence and changed paths: this page and [[Custom Agent Design - 2026-10-16]]. Validation: linked record, frontmatter, source paths and local links checked; no application tests rerun by Documentation Analyst. Next owner: Test Specialist rechecks rows 9 and 11; Platform Manager decides parent closure. See [[Agent Fleet]] and [[Workflows]].

2026-10-16 09:10 +11:00 — Owner `documentation-analyst`; coordinator `platform-manager`; requestId `custom-agent-remediation-20261016-001`; taskId `persist-independent-signoff`. Outcome: entity current state superseded to final independent Tester **PASS**, 12 PASS / 0 FAIL / 0 BLOCKED; parent closure remains Platform Manager's responsibility. Evidence: live Tester result `44b437d3-56f8-4bca-88d4-f4814cf35b0d` and [[Custom Agent Design - 2026-10-16]]. The coordinator-supplied receipt string `44b437d3-56f8-4fca-88d4-f4814cf35b0d` did not match the API event; the verified `4bca` ID is used. Validation: linked record and page metadata/links checked; no application tests rerun. Next owner: Platform Manager closes or reports parent state. Linked through [[Agent Fleet]] and [[Workflows]].

## Sources

- [Import, generation and export module](../../../custom-agent-import.mjs)
- [Importer tests](../../../custom-agent-import.test.mjs)
- [Designer browser regression](../../../tests/custom-agent-navigation.playwright.mjs)
- [Test scripts](../../../package.json)
- [Runtime and manual activation guidance](../../../README.md)
- [Importer definition](../../../.github/agents/content-to-agent-importer.agent.md)
- [Platform Manager definition](../../../.github/agents/platform-manager.agent.md)
- [Fleet instructions](../../../.github/instructions/agent-fleet.instructions.md)
- [Developer prompt](../../../.github/prompts/develop.prompt.md)
- [Full Smoke Test prompt](../../../.github/prompts/full-smoke-test.prompt.md)
- [Full Smoke Test skill](../../../.github/skills/full-smoke-test/SKILL.md)
- [Server discovery](../../../agent-command-server.mjs)
- [Designer requirements](<../../Product Development/agentdesigner.md>)
- [Importer-builder requirements](<../../Product Development/agent importer builder.md>)
- [Company profile](../../../.github/instructions/company-profile.instructions.md)
