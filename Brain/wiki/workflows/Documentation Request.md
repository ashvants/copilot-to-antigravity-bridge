---
title: "Documentation Request"
type: workflow
source_paths:
  - ".github/agents/documentation-analyst.agent.md"
  - ".github/instructions/agent-fleet.instructions.md"
  - "Brain/wiki/workflows/Fleet Coordination.md"
related:
  - "[[Workflows]]"
  - "[[Documentation Analyst]]"
  - "[[Fleet Coordination]]"
  - "[[Secretary Agenda]]"
status: active
created: 2026-09-12
updated: 2026-10-16
---

# Documentation Request

1. Secretary sends a scoped request with shared `requestId`, distinct `taskId`, source paths, output, editable files, dependencies, validation and next recipient.
2. When evidence is needed, Secretary assigns Research Analyst through a supported invocation; the analyst acknowledges and returns one evidence brief to Secretary. A message alone is not assignment or acknowledgment.
3. Secretary routes the same brief to CEO for a business decision when required. No approval is inferred from a research result.
4. Documentation Analyst records the attributable result, decision state, source traceability, gaps and follow-up; updates relevant pages and MOCs.
5. Documentation Analyst returns changed paths, MOC links, validation scope, gaps and next owner to Secretary. Secretary confirms the result before closing the parent.
6. Platform Manager reviews retention or deletion changes before any such change.

### Example: `fleet-sync-20261016-001`

See [[Business Readiness Research and Decision Agenda - 2026-10-16]]. Actual Research Analyst task `business-readiness` returned to Secretary; Documentation Analyst task `fleet-documentation` returned linked wiki changes. The coordinator verified live messages and relayed the documentation result because the worker lacked a reporting tool in its current session. Regression evidence is recorded; complete fleet smoke acceptance remains unverified. No CEO/Platform Manager invocation or business decision is claimed.
