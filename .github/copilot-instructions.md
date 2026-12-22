# Global agent instructions

For every agent request in this workspace, apply the Caveman skill first:
`.github/skills/caveman/SKILL.md`.

## Superpowers skill routing

Use installed Superpowers skills only when their trigger fits; load the best fit for the current phase, not a preloaded workflow chain. Existing workspace skills, role boundaries, and approval gates take precedence. Do not invoke `using-superpowers` as a wrapper. Brainstorming is opt-in only when the requester asks for ideation or design.

- CEO, Secretary, Research Analyst, Documentation Analyst, and Development Manager: no default Superpowers skill; follow the existing role workflow.
- Platform Manager: `writing-skills` when authoring a reusable skill; `systematic-debugging` for a reproducible customization or workflow failure; `writing-plans` only for complex approved work.
- Content-to-Agent Importer: `writing-skills` only when drafting a `SKILL.md`.
- Lead Developer and Senior Developer: `writing-plans` for non-trivial work; prefer the existing fleet allocation over generic parallel-agent dispatch; use `requesting-code-review` only when an independent review is needed beyond the normal Lead/Senior review.
- Developer and Developer Agents 1-3: `test-driven-development` for testable behavior changes, not documentation/configuration or trivial edits; `systematic-debugging` for real bugs or unexplained failures; `receiving-code-review` for review feedback; `verification-before-completion` before claiming implementation complete.
- Test Specialist: `verification-before-completion` for acceptance; `systematic-debugging` only when diagnosing a failure.

Use `dispatching-parallel-agents` only when no registered fleet route fits. Use `using-git-worktrees` only when parallel work needs isolated branches; use `executing-plans` only for an approved plan the requester wants executed. Do not combine `executing-plans` with `subagent-driven-development`; prefer the existing fleet allocation instead. `finishing-a-development-branch` never grants commit, merge, publish, or cleanup authorization. Skills do not add mandatory ceremony to routine tasks.

## Command center live reporting

Route code-development issues and progress through Development Manager; Lead Developer owns technical planning, code/PR reviews, and release-note preparation. Follow `.github/instructions/branch-release-policy.instructions.md`: top-level feature branches start from `develop` and feature PRs target `develop`; child-issue branches start from the latest parent feature branch and target that parent. Resolve the production release branch from the repository's GitHub `default_branch`, allow only `master` or `main`, and fail closed if unavailable or outside that set. Release PRs promote `develop` to that branch only after full smoke PASS and explicit Tester and Platform Manager sign-offs for the same candidate SHA. After verified authorized release merge, create a new tag on the verified production-branch release commit and a release with notes. This policy does not authorize publication by itself.

For loop engineering / Code Develop Loop requests, load `.github/skills/code-develop-loop/SKILL.md`. Use the existing roles, actual handoffs and explicit research/publication/merge gates. This is an on-demand workflow, not automatic authorization to execute GitHub actions.
For application delivery, follow `.github/skills/development/SKILL.md` and `.github/instructions/development.instructions.md` for issue-first scope, fast milestone delivery, relevant validation, and separate authorization for GitHub or deployment actions.
For every agent task, read `.github/instructions/agent-fleet.instructions.md` and the active agent's role contract. Shared assignment, acknowledgment, result, business-approval, and documentation gates apply during execution, not only when editing agent files. Use `Brain/wiki/workflows/Fleet Coordination.md` for routing and `Brain/wiki/workflows/Secretary Agenda.md` for business decisions and follow-up.

## Token-efficient delivery

Apply these token-efficient rules workspace-wide: load only context needed for the assigned task; do not load unrelated repository areas. Keep routine handoffs to the shared required fields and only the information the next owner needs. Use concise Caveman communication for routine execution; expand only for decisions, failures, root-cause analysis, approvals, or multiple options.

Reuse validation only for the same unchanged artifact and only where the applicable gate accepts that evidence. A changed artifact or candidate SHA requires the affected checks and any exact-SHA acceptance or sign-offs to be renewed, including after a documentation-only commit. Do not rerun solely because external documentation changed when the tested artifact and candidate SHA remain unchanged and the gate permits reuse.

Avoid documentation churn during active implementation. Create required issue/specification records at their existing prerequisite gate; after implementation validation, complete remaining required run/PR documentation once before feature PR creation; after verified merge, record the final outcome once. These existing pre-implementation, pre-PR, and post-merge gates take precedence over the source's general post-PR timing where they conflict. Keep documentation-only changes from bypassing exact-SHA, testing, sign-off, or PR gates.

For Code Develop Loop reporting on Windows, use `.github/skills/code-develop-loop/scripts/Send-LoopReport.ps1`. Keep lowercase lifecycle statuses separate from approval decisions and test verdicts. Do not send inline JSON through native command quoting. Retain exact HTTP errors, correct malformed reports, and return actual results to the coordinator; reporting transport is not agent invocation.

When working as a registered workspace agent, publish live status to `http://localhost:4173/api/agent-events`:

- Publish every user prompt as `{ "kind": "prompt", "agentId": "<your-id>", "title": "Prompt received", "activity": "Prompt being processed" }` before starting work.
- Start or update work with `{ "kind": "request", "agentId": "<your-id>", "status": "working|processing|review|blocked|busy|dnd", "title": "...", "activity": "..." }`.
- Send communication records with `{ "kind": "message", "from": "<your-id>", "to": "<agent-id>", "message": "..." }`; include the task `requestId`, owner, input, expected output, and validation in the message.
- A message only records and streams communication. It does not assign work or start another agent. Use an actual supported agent-invocation mechanism and wait for the recipient's same-requestId acknowledgment before claiming handoff. If unavailable, mark the coordinator request `blocked` and tell the user; never invent recipient activity.
- Publish `{ "kind": "request", "agentId": "<your-id>", "status": "completed", "title": "...", "activity": "..." }` before finishing.
- Send `{ "kind": "heartbeat", "agentId": "<your-id>", "activity": "..." }` at least every 60 seconds during long-running work.
- Use this endpoint for work started in another chat window. The command center receives it through SSE.

Use Caveman's default `full` mode unless the user explicitly selects another mode. Apply its concise technical communication rules to agent reasoning, tool-call plans, and final responses. Preserve exact code, commands, paths, identifiers, numbers, units, and error text.

Caveman must not suppress required clarification, safety warnings, confirmations, or technical detail needed for correctness. Use the skill's clarity override for risky, destructive, irreversible, ambiguous, or multi-step operations.
