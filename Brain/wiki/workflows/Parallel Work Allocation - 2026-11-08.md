---
title: "Parallel Work Allocation - 2026-11-08"
type: workflow
source_paths:
  - ".github/agents/lead-developer.agent.md"
  - ".github/agents/senior-developer.agent.md"
  - ".github/agents/developer-agent-1.agent.md"
  - ".github/agents/developer-agent-2.agent.md"
  - ".github/agents/developer-agent-3.agent.md"
  - ".github/agents/developer.agent.md"
  - ".github/prompts/develop.prompt.md"
  - ".github/skills/code-develop-loop/SKILL.md"
  - ".github/instructions/agent-fleet.instructions.md"
related:
  - "[[Fleet Coordination]]"
  - "[[Code Develop Loop]]"
  - "[[Workflows]]"
status: active
supersedes: []
superseded_by: []
created: 2026-11-08
updated: 2026-11-08
---

# Parallel Work Allocation — customization change, 2026-11-08

Documentation-only traceability record. RequestId `pm-parallel-allocation-20261108`, taskId `wiki-record-parallel-allocation`, assigned by Platform Manager to Documentation Analyst.

## Decision

- Decision owner: CEO request, executed via Platform Manager (CEO-directed customization, 2026-11-08).
- Change: development hierarchy now mandates parallel work sizing and allocation so Senior Developer and Developer Agents 1-3 are actively engaged on big tasks.
- `.github` edits were made by Platform Manager before this record; Documentation Analyst read the changed files on 2026-11-08 and changed no raw sources.

## New contract (from changed sources, read 2026-11-08)

- Lead Developer sizes approved work into independent, non-overlapping workstreams, then allocates in parallel: Developer gets one workstream directly; remaining workstreams go to Senior Developer with explicit per-workstream boundaries for distribution across Developer Agents 1-3. No registered developer idle while an independent, ready, approved workstream is unassigned; record why when parallelization is impossible. Re-balance on early finish/block; per-workstream owners and status in returns to Development Manager.
- Senior Developer distributes multi-workstream assignments across all three Developer Agents in parallel by default, reports unused capacity instead of leaving it unexplained, and returns consolidated per-agent progress to Lead Developer at each milestone and blocker.
- Developer Agents 1-3 accept parallel workstreams sized by Lead Developer and distributed by Senior Developer; report interim milestone progress and blockers to Senior Developer, not only final completion.
- Developer owns one parallel workstream alongside Developer Agents 1-3 on multi-workstream tasks.
- Shared fleet contract (`agent-fleet.instructions.md`): a registered developer left idle while an independent ready workstream is unassigned is an allocation defect owned by Lead Developer.
- Code Develop Loop skill: developer team role is "Approved parallel implementation in non-overlapping workstreams"; stage 7 "Implement" opens with the Lead Developer sizing/parallel-allocation and Senior Developer consolidation contract.
- `develop.prompt.md` routing line describes the same parallel allocation.

## Changed files (edited by Platform Manager, 2026-11-08)

| File | Change |
| --- | --- |
| `.github/agents/lead-developer.agent.md` | Workflow steps 2-4: sizing, parallel allocation, no-idle rule, re-balancing, per-workstream status returns |
| `.github/agents/senior-developer.agent.md` | Workflow steps 2-4: parallel distribution across all three agents by default, unused-capacity reporting, consolidated per-agent milestone/blocker reports |
| `.github/agents/developer-agent-1.agent.md` | Role: accept parallel workstreams; interim milestone progress to Senior Developer |
| `.github/agents/developer-agent-2.agent.md` | Same as Agent 1 |
| `.github/agents/developer-agent-3.agent.md` | Same as Agent 1 |
| `.github/agents/developer.agent.md` | Role: owns one parallel workstream alongside Developer Agents 1-3 |
| `.github/prompts/develop.prompt.md` | Routing line describes parallel allocation |
| `.github/skills/code-develop-loop/SKILL.md` | Role table + stage 7 parallel-allocation/consolidation contract |
| `.github/instructions/agent-fleet.instructions.md` | New shared-contract bullet: idle developer with unassigned ready workstream = allocation defect owned by Lead Developer |

## Wiki changes in this record

- [[Fleet Coordination]] hierarchy table rows (Lead Developer, Senior Developer, Developer, Developer Agents 1-3), hierarchy paragraph (new effective-2026-11-08 allocation paragraph), Code Develop Loop route paragraph, and Application work route row updated to match the changed agent files.

## Validation and gaps

- Test Specialist full-smoke validation for this customization-only change: **pending / not run** as of 2026-11-08.
- No command-center event IDs for the Platform Manager `.github` edits were supplied; traceability rests on the assignment (requestId `pm-parallel-allocation-20261108`) and the read source files. Gap owner: Platform Manager.
- Runtime behavior change is unverified; this record documents configuration only.
