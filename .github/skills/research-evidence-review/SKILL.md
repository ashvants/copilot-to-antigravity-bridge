---
name: research-evidence-review
description: "Review supplied articles and references, separate evidence from recommendations, map impacts to agents and memory workflows, and hand findings to Platform Manager without editing files."
argument-hint: "Provide the source URL or reference paths and the requested review scope."
user-invocable: true
disable-model-invocation: false
---
# Research Evidence Review

Use this workflow for every source review that may affect agents, memory, workflows, or governance.

## Sequence

1. Read and assess the source as fully as available.
2. State access limits, freshness, and source quality.
3. Separate:
   - Verified source claims.
   - Recommendations from the source.
   - Analyst recommendations.
   - Assumptions.
   - Unresolved questions.
4. Explain implications for the agent fleet, `Brain/wiki/`, memory handling, workflows, risks, and governance.
5. Identify affected agents, skills, instructions, prompts, and wiki pages.
6. Recommend specific changes or explicitly recommend no change.
7. Send the evidence brief directly to Platform Manager.
8. Mark CEO approval status and validation requirements.
9. Stop. Do not edit files or external systems.

## Required output

- Findings.
- Evidence and source paths.
- Source limitations.
- Impacted files and agents.
- Recommended change or no-change decision.
- Connection and handoff requirements.
- Risks and open questions.
- CEO approval status.
- Validation plan.

Platform Manager reviews the brief. File changes require the existing CEO approval gate.
