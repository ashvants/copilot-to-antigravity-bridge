---
title: "Agent Fleet"
type: moc
source_paths:
  - ".github/agents/"
  - ".github/agents/CEO.agent.md"
  - ".github/agents/platform-manager.agent.md"
  - ".github/agents/development-manager.agent.md"
  - ".github/agents/lead-developer.agent.md"
  - ".github/agents/senior-developer.agent.md"
  - ".github/agents/developer.agent.md"
  - ".github/agents/developer-agent-1.agent.md"
  - ".github/agents/developer-agent-2.agent.md"
  - ".github/agents/developer-agent-3.agent.md"
  - ".github/agents/secretary.agent.md"
  - ".github/agents/research-analyst.agent.md"
  - ".github/agents/documentation-analyst.agent.md"
  - ".github/agents/test-specialist.agent.md"
  - ".github/agents/content-to-agent-importer.agent.md"
  - ".github/agents/platform-manager.agent.md"
  - ".github/skills/code-develop-loop/SKILL.md"
  - "profiles/ceo/canvas/ceo-delegation-flow/design-flows/f5ded0aa-f8d5-4c3f-bc3d-0420d472ed21.json"
  - "agent-command-server.mjs"
related:
  - "[[Brain Home]]"
  - "[[Workflows]]"
status: active
created: 2026-09-12
updated: 2026-10-20
---

# Agent Fleet

Approved development hierarchy: **CEO -> Platform Manager -> Development Manager -> Lead Developer -> Senior Developer -> Developer Agents 1-3**. The existing **Developer** role also reports to Lead Developer in the [CEO Delegation Flow](../../../profiles/ceo/canvas/ceo-delegation-flow/design-flows/f5ded0aa-f8d5-4c3f-bc3d-0420d472ed21.json). CEO -> Secretary remains the separate business/intake and follow-up route.

## Canvas isolation requirement

Each canvas is unique. Each agent instance assigned to a canvas is unique to that canvas, and work/status in one canvas must never appear in another. This applies even when different canvases use instances of the same fleet-source agent. See [[Canvas Agent Isolation - 2026-10-17]] for implementation, bounded tests, and 2026-10-19 post-restart live verification; it does not claim a full fleet smoke.

- [[Documentation Analyst]] · [agent definition](../../../.github/agents/documentation-analyst.agent.md) · event ID `documentation-analyst`
- [[Fleet Coordination]]
- [[Canvas Agent Isolation - 2026-10-17]]
- [[Secretary Agenda]]
- [[Content-to-Agent Importer]] · [agent definition](../../../.github/agents/content-to-agent-importer.agent.md) · event ID `content-to-agent-importer` — actual attributed importer-fixture return; final independent smoke **12 PASS / 0 FAIL / 0 BLOCKED**, no unresolved defects. No AI provider or automatic activation. PM parent closure and exact limits/evidence are in the linked design workflow.
- CEO: [`.github/agents/CEO.agent.md`](../../../.github/agents/CEO.agent.md) · event ID `ceo`
- Platform Manager: [`.github/agents/platform-manager.agent.md`](../../../.github/agents/platform-manager.agent.md) · event ID `platform-manager`
- CEO Secretary: [`.github/agents/secretary.agent.md`](../../../.github/agents/secretary.agent.md) · event ID `secretary`
- Research Analyst: [`.github/agents/research-analyst.agent.md`](../../../.github/agents/research-analyst.agent.md) · event ID `research-analyst`
- Developer: [`.github/agents/developer.agent.md`](../../../.github/agents/developer.agent.md) · event ID `developer`
- Test Specialist: [`.github/agents/test-specialist.agent.md`](../../../.github/agents/test-specialist.agent.md) · event ID `test-specialist`
- Development Manager: [`.github/agents/development-manager.agent.md`](../../../.github/agents/development-manager.agent.md) — event ID `development-manager`; coordinates code delivery and reports to Platform Manager.
- Lead Developer: [`.github/agents/lead-developer.agent.md`](../../../.github/agents/lead-developer.agent.md) — event ID `lead-developer`; technical plan, allocation, reviews, and release-note preparation.
- Senior Developer: [`.github/agents/senior-developer.agent.md`](../../../.github/agents/senior-developer.agent.md) — event ID `senior-developer`; supervises Developer Agents 1-3 and reports to Lead Developer.
- Developer Agent 1: [`.github/agents/developer-agent-1.agent.md`](../../../.github/agents/developer-agent-1.agent.md) — event ID `developer-agent-1`.
- Developer Agent 2: [`.github/agents/developer-agent-2.agent.md`](../../../.github/agents/developer-agent-2.agent.md) — event ID `developer-agent-2`.
- Developer Agent 3: [`.github/agents/developer-agent-3.agent.md`](../../../.github/agents/developer-agent-3.agent.md) — event ID `developer-agent-3`.

## Development, test, and documentation route

[[Fleet Coordination]] · [[Code Develop Loop]] · [Code Develop Loop skill](../../../.github/skills/code-develop-loop/SKILL.md) · [CEO Delegation Flow canvas](../../../profiles/ceo/canvas/ceo-delegation-flow/design-flows/f5ded0aa-f8d5-4c3f-bc3d-0420d472ed21.json)

Platform Manager coordinates operational research review and the overall loop; CEO/user business or customization approval remains separate. After final research approval, Documentation Analyst records the issue specification; Development Manager coordinates delivery through Lead Developer and Senior Developer to Developer/Developer Agents 1-3. Lead Developer reviews; Test Specialist independently tests the exact candidate SHA and routes defects through the coordinator for fix/retest. Documentation Analyst records the outcome and gaps and returns it to Platform Manager. Feature branches start from `develop`, and feature PR target is `develop`; full smoke and same-SHA Test Specialist plus Platform Manager sign-offs gate a separate `develop` -> `master` release PR. This is the defined route, not a claim that a run, smoke, approval, merge, or publication occurred.

- [[Code Develop Loop]] — ordered workflow using existing fleet roles.
- [[workflows/loops/code-develop-loop-20261017|Code Develop Loop - 2026-10-17]] — design validation and role-routing audit.

## Current change and validation

- [[Business Readiness Research and Decision Agenda - 2026-10-16]] - `fleet-sync-20261016-001`: actual research and documentation returns collected; coordinator verified live receipts and regression checks. Fresh-session tools and complete fleet acceptance remain unverified; business approval pending.

- [[Custom Agent Design - 2026-10-16]] — requestId `custom-agent-remediation-20261016-001`, taskId `persist-independent-signoff`; actual Test Specialist final signoff **PASS**, full smoke **12 PASS / 0 FAIL / 0 BLOCKED**, no unresolved defects. `CC-REPORTING-001` and `IMPORT-VALIDATE-001` closed. Platform Manager owns parent closure; the linked workflow preserves the verified receipt, evidence and limits.

## Latest smoke result — 2026-10-19

- [[Fleet Coordination#Test Specialist full-smoke return — 2026-10-19|Test Specialist result]] — request `stoiq-agent-restructure-20261019-1944`, tester task `agent-hierarchy-full-smoke`: **TESTING FAILED**, **2 PASS / 1 FAIL / 9 BLOCKED or incomplete**. At that full-smoke checkpoint, targeted Node tests **11/11** and the existing canvas-isolation fixture passed; cross-canvas live verification was blocked because the real second canvas had zero agents. See linked record for conflict-marker regression blockers and the source return. This is not full-smoke acceptance; the later bounded canvas-specific test is separately recorded below.

## Canvas-specific technical acceptance — 2026-10-19

- [[Canvas Agent Isolation - 2026-10-17]] · [[Fleet Coordination]] — request `b52b7f85-6b8e-49c5-8b09-30e132a495e2`, Tester task `canvas-final-runtime-acceptance`: **17 technical groups PASS / 0 FAIL / 0 technically BLOCKED**, with 49 Node tests, 12 browser/acceptance scripts, and 210/210 working-tree manifest hashes matched at tester completion. Parent-restarted backend was independently read-only verified with 14 persisted personas; the user's real second canvas remained empty and untouched. After documentation-only edits, 207/210 manifest hashes remain unchanged. This is bounded canvas/runtime evidence, not a full-fleet smoke, release-SHA sign-off, or publication approval; final docs/live recheck and Platform Manager parent closure remain.
