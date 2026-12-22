---
name: "Develop Locally"
description: "Implement or debug a scoped Node.js or browser feature, preserving current behavior and validating the result."
argument-hint: "Describe the feature, defect, and acceptance criteria."
agent: "Development Manager"
---

Use the [development skill](../skills/development/SKILL.md) and [development rules](../instructions/development.instructions.md). Confirm the linked issue, approved scope, measurable acceptance criteria, owner, non-overlapping files, and applicable checks. Search open and closed issues first; reuse a suitable issue or create a duplicate-free issue.

Route approved code tasks through Lead Developer, which sizes the work and allocates independent workstreams in parallel: Developer directly, and Senior Developer distributing the remaining workstreams across Developer Agents 1-3. No registered developer stays idle while an independent approved workstream is unassigned. Start the first ready slice promptly; ask only blocking questions and report progress or blockers early.

Run changed-surface checks first, then relevant regression. Do not run unrelated checks by default. Follow all required major-feature, fleet, and release smoke gates.

Pass the confirmed scope, acceptance criteria, owner, non-overlapping boundaries, validation, and same-requestId/taskId to Lead Developer. Track progress and test-report status; return timely overall updates, blockers, evidence, and residual risks to Platform Manager. Do not claim independent Test Specialist acceptance.

For a Code Develop Loop run, follow [its approval and publication gates](../skills/code-develop-loop/SKILL.md); this prompt does not authorize GitHub actions. Use the loop reporting helper on Windows.
