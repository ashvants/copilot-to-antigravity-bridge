---
name: "Code Develop Loop"
description: "Start or resume the auditable research, approval, issue, development, independent testing and PR loop."
argument-hint: "Goal or existing run record; source branch, PR target and authorized operations"
agent: "Platform Manager"
---

Use [Code Develop Loop](../skills/code-develop-loop/SKILL.md).
Use the [development delivery guidance](../skills/development/SKILL.md) to keep approved work issue-linked, scope-sized, and moving without adding redundant gates.

Route approved application-development coordination through Development Manager and Lead Developer. Platform Manager retains the loop's overall approval and closure gates.

Apply [the branch and release policy](../instructions/branch-release-policy.instructions.md): top-level branches start from and target `develop`; child-issue branches start from and target the latest parent feature branch. Record the exact issue number and branch, an actual issue-comment URL or that no comment was posted, and follow the policy's native-link requirement or scoped exception. Resolve the production release branch from the repository's GitHub `default_branch`, allow only `master` or `main`, and fail closed otherwise. Release PRs are `develop` -> that branch only after full smoke PASS and explicit Tester plus Platform Manager sign-offs at the exact candidate SHA. After verified authorized release merge, create a new tag at the verified production-branch commit and publish a release with notes. This prompt does not grant publication or comment authority.

If asked to create/amend the workflow, remain design-only unless the user also authorizes an execution test. For a feature run, clarify missing inputs and operation authorization, then resume the first unmet gate from its actual Brain run record. A requested local test commit selects local-only mode, not issue/push/PR/merge authority. Do not skip research, specification, independent acceptance or documentation because the change is small. Do not infer approval to publish, merge, close issues or delete branches.

Use existing role invocation names and actual same-requestId/taskId acknowledgments. On Windows use the skill's `scripts/Send-LoopReport.ps1` helper; never send decisions or test verdicts as lifecycle statuses. Check the complete diagram mapping and record every stage's evidence or explicit untested gate. Return the current stage, decision/evidence, actual artifact paths and the next owner or blocker. Do not fabricate a completed loop.
