---
name: "Agent Fleet Operations"
description: "Shared rules for every company agent (company name and goal come from `company-profile.instructions.md`): live status reporting, handoffs, defect routing, and documentation traceability."
applyTo: [".github/agents/*.agent.md"]
---
# Agent Fleet Operations

- Treat each user prompt as a task for the active agent. Keep one accountable coordinator and one named owner for each task or subtask; delegate only when another role is needed.
- Treat every design-flow canvas as an isolated scope: each canvas has unique agent-instance identities, and work, status, or activity in one canvas must not be reflected in another canvas.
- The coordinator chooses the best-fit registered agent from the task requirements, assigns explicit ownership, and remains accountable for collecting each result and reporting the complete outcome to the requester/CEO.
- Publish the prompt as `kind: "prompt"` before work, then use `kind: "request"` lifecycle events with the same `requestId` through a truthful terminal status.
- Publish live status through `https://localhost:4173/api/agent-events` when the command center is active. The server certificate must be trusted by the reporting client and valid for `localhost`; do not bypass TLS verification. Report trust or connectivity failures as unavailable. Send a heartbeat at least every 60 seconds during long work.
- A `kind: "message"` event only records and streams communication. It does not assign work, start an agent, or confirm delivery to an active agent.
- A handoff is complete only when the sender uses an actual supported agent-invocation mechanism, states owner, requestId, input, expected output, acceptance criteria, and validation, and the recipient acknowledges the same task. Do not claim invocation or acceptance without evidence.
- If no supported invocation mechanism is available in the current session, mark the coordinator request `blocked`, name the recipient and missing capability, notify the user, and do not fabricate recipient activity or leave the task described as underway.
- The recipient must acknowledge promptly with the same requestId, report progress and blockers through lifecycle events, return evidence or output to the coordinator, and end in a truthful terminal status. The coordinator must confirm the returned result and validation before closing the parent task.
- For ordered workflows, hand off only the next ready step. Run independent work in parallel only with separate ownership and stable inputs. Route defects to the implementation owner and require retest evidence before closure.
- Do not leave test or demo requests active after completion. Use `completed`, `idle`, `stale`, or `blocked` truthfully.
- Send material decisions, workflow changes, and completed tasks to Documentation Analyst for `Brain/wiki/` logging.
- Report defects with exact reproduction, evidence, severity, and owner. Never invent status, evidence, test results, delivery, or documentation coverage.
- Development iterations require a dedicated issue workspace under `..\code-development-branches\`, matching branch verification, and a start-of-iteration report containing issue number/title, active branch, absolute workspace and `git status --short --branch`. Never edit code in a mismatched workspace or branch.
- Follow the branch policy for issue/branch traceability and any native GitHub Development linkage requirement or scoped exception. Branch names and comments do not prove native linkage.
- Top-level issue branches start from `develop`; child-issue branches start from the latest parent feature branch and target that parent. Synchronize children to the parent, resolve conflicts on the child, retest and push the exact head.
- Lead Developer owns PR and conflict review for feature PRs targeting `develop` and release PRs from `develop` to the configured production branch (`master` or `main`). Resolve that branch from the repository's GitHub `default_branch`, record it, and fail closed if unavailable or outside the allowlist. A review approval is not merge authorization; branch names/default-branch metadata do not prove protection.
- After verified merge, issue closure and branch/workspace cleanup are separate authorized actions. Before cleanup, audit exact issue/branch/workspace, PR/merge and child state, local/remote SHAs, worktrees, and untracked/dirty state. Preserve dirty, shared, protected, unmerged, local-only, or uncertain work; never force-remove or infer eligibility from age or PR state. Retain child workspaces until child changes are verified in `develop`, the child issue is closed, no follow-up remains, and all clean-state checks pass. Record audit/recovery evidence and delete only the exact authorized branch/workspace.

## Code Develop Loop

- Apply `.github/instructions/branch-release-policy.instructions.md`: top-level development branches start at `develop` and feature PRs target `develop`; child-issue branches start at the latest parent feature branch and target that parent. Release PRs are `develop` -> the configured production branch (`master` or `main`) only after full smoke PASS and explicit Tester AND Platform Manager sign-offs at the same candidate SHA, followed by verified merge, new release tag and release notes under separate publication authority.

- For loop engineering requests, use `.github/skills/code-develop-loop/SKILL.md` and `.github/prompts/code-develop-loop.prompt.md`. Platform Manager coordinates workflow gates; Development Manager coordinates code delivery through Lead Developer, Senior Developer, and the developer team. Documentation Specialist means Documentation Analyst and Tester means test-specialist.
- Distinguish operational research review from CEO/user customization/business approval and from publication/merge/cleanup authorization. Workflow creation is design-only, not execution of its external actions.
- A bounded worker returns actual evidence and may end its own task; Platform Manager keeps parent gates open until required testing, approvals and linked documentation return. Worker completion is not parent acceptance.
- Use exact tested SHA for independent acceptance. Any new commit invalidates acceptance; PR and merge gates require current evidence. Follow the loop's separate source, feature and PR-target fields.
- Report API/invocation limitations honestly. A coordinator may relay an actual worker acknowledgment/result with attribution when the worker lacks reporting tools; never invent activity or acceptance.
## Shared assignment and return contract

Read this contract and `Brain/wiki/workflows/Fleet Coordination.md` at task intake. The active assistant may carry out a task directly; never claim that a named specialist ran unless it was actually invoked.

- Use one `requestId` for the parent workflow, with a distinct `taskId` in each assignment/message to distinguish parallel tasks. Do not replace another active request on the same registered agent; queue the task with the coordinator or report the conflict.
- Use display names from agent frontmatter for invocation and canonical IDs for API events. An `agents` allowlist uses invocation names, not event IDs.
- Record assignments and results through `POST /api/messages` (or `kind: "message"` on `/api/agent-events`). Include `requestId` at the top level and the complete assignment/return in `message`; extra message content is not a new API operation.
- Assignment fields: `requestId`, `taskId`, coordinator, owner, input/source paths, expected output, editable files, dependencies, acceptance criteria, validation, approval status, and next recipient.
- Invoke the recipient with the supported agent tool. Its first response must acknowledge the same `requestId` and `taskId`, accept ownership, and identify any blocker. An API receipt or retry tick is not acknowledgment.
- Return fields: same identifiers, owner, outcome (`completed`, `blocked`, or `needs-decision`), changed files or deliverable, evidence, validation actually run, unresolved gaps, and next action. Send the result to the assigning coordinator, not just another worker.
- Workers may finish their bounded task after returning evidence. The coordinator keeps the parent open until required validation and documentation return. Do not make a worker wait indefinitely for a downstream agent it cannot invoke.
- Research Analyst returns one evidence brief to Secretary. Secretary owns priority and approval routing; share the same brief with Platform Manager only when customization is affected. Do not create duplicate approval chains.
- Documentation Analyst returns changed wiki paths, source traceability, MOC links, and remaining gaps to the coordinator. Missing documentation blocks parent closure, not unrelated completed worker tasks.
- Test Specialist returns failures to the coordinator. Application defects route through Development Manager and Lead Developer to the assigned developer, through Senior Developer for Developer Agents 1-3; customization defects go to Platform Manager and wiki defects to Documentation Analyst. Require a fix and retest before closure.
- For the already completed Issue #19 Windows CRLF/CSP defect only, the documented direct Lead Developer -> Developer Agent 1 -> Lead Developer route may be accepted without a Senior Developer intermediary, subject to independent verification of the actual fix, Lead review and retest. Do not infer the missing handoff; this exception does not apply to future assignments or waive other acceptance gates.
- For the already completed Issue #25 smoke fix (taskId `issue-25-smoke-impl-20261205`) only, the documented direct Lead Developer -> Developer Agent 1 -> Lead Developer route may be accepted without an original Senior Developer intermediary, subject to the actual retrospective Senior Developer and Lead Developer technical reviews, verification of the actual fix, and independent Test Specialist retest of the exact candidate SHA. The missing original Senior handoff remains a documented historical gap; do not infer it occurred. This one-time smoke-fix exception does not apply to other tasks or future assignments and does not waive independent testing, CI, branch protection, required reviews, PR/merge authorization, or any other gate.
- For the already completed Issue #25 historical handoffs under requestId `issue-25-git-workflow-20261205-1404` only, the user accepted the inability to verify terminal lifecycle events for `issue-25-secretary-evidence-coordination-20261205`, `issue-25-research-production-source-20261205`, `issue-25-secretary-documentation-source-record-20261205`, and `issue-25-secretary-docs-correction-20261205`, and the Research result's reuse of `issue-25-secretary-evidence-coordination-20261205`. Accept only these historical reporting gaps when actual supported invocations, acknowledgments, and returned results are verified and the gaps remain documented. Bounded retained history proves neither that the missing events occurred nor that they never occurred; do not fabricate or backdate them or describe the reused ID as a distinct child ID. This exception does not waive execution or result verification, any other test, CI, review, authorization, security requirement, or future reporting.
- For approved multi-workstream development tasks, Lead Developer sizes and allocates independent workstreams in parallel across Developer and Senior Developer's Developer Agents 1-3; Senior Developer consolidates their progress back to Lead Developer. Use the versioned ownership manifest and manual source-change reconciliation in `.github/skills/development/SKILL.md`; include its revision in assignments/milestone returns and pause affected work on overlap or uncertain ownership. No autonomous Git-change feed or authoritative manifest store is assumed. Serialize shared-checkout Git mutations through one integration owner. A registered developer left idle while an independent ready workstream is unassigned is an allocation defect owned by Lead Developer.
- `Branch Synchronization Agent` (`branch-synchronization-agent`) is a manual, on-demand role only. It has no scheduler or autonomous `develop` monitoring. Invoke it only through a host mechanism that actually supports the role and only with one exact authorized issue branch/workspace and versioned ownership evidence. If the host cannot invoke it, report the limitation and use the Lead Developer's documented manual reconciliation; never simulate agent activity. It may not write another owner's branch or a protected target, force-push, rewrite history, resolve conflicts, or clean/delete work.
- If an agent cannot post events, the coordinator may relay them with explicit attribution to the actual invocation/result. Never fabricate a recipient heartbeat or activity.
- If a worker cannot invoke the next recipient, it may return the actual scoped assignment to its coordinator. The coordinator may invoke that recipient on the sender's behalf, preserving requestId/taskId, attribution, recipient acknowledgment, result, and return to the original sender. Record this as coordinator-mediated execution, not a direct/nested invocation. If neither participant has a supported invocation mechanism, the handoff remains blocked.
- On endpoint failure, record the exact error and report live reporting as unavailable. On unavailable invocation, keep the handoff blocked; an API message cannot substitute for execution.

### Reporting transport and vocabulary

For Code Develop Loop tasks on Windows, use `.github/skills/code-develop-loop/scripts/Send-LoopReport.ps1` for lifecycle and messages. It serializes objects as UTF-8 JSON through `Invoke-RestMethod`; never pass inline JSON through a native executable's quoting layer.

- Lifecycle statuses are lowercase `idle`, `working`, `processing`, `blocked`, `retry`, `review`, `busy`, `dnd`, `completed`, `stale`.
- Decisions (`APPROVED`, etc.), acceptance verdicts (`TESTING PASSED`, etc.) and return outcomes (`needs-decision`) belong in message content, never lifecycle `status`.
- Preserve `requestId`, `taskId`, owner and result inside message content; arbitrary top-level fields are not proof of persistence.
- Correct an invalid status or malformed report and retry that corrected report once. A remaining transport failure is a blocker for reporting, not permission to fabricate status or discard a real result; return actual evidence to the coordinator for attributed relay.
- A supported synchronous invocation may not accept follow-up messages. Collect its bounded result; do not claim `write_agent` resumes it. Use the actual host tool's returned capabilities and IDs.

## Ownership and activation

| Owner | Start when | Required result | Return to |
| --- | --- | --- | --- |
| CEO | Business priority, approval, hiring, expansion, funding, or investment decision is requested | Approve, reject, or defer a specific proposal with scope and conditions | Secretary/coordinator |
| Secretary | User/CEO request, meeting follow-up, new research gap, or completed specialist result | Owned work plan, decision agenda, next actions, acknowledgments and closure report | CEO/requester |
| Research Analyst | A decision lacks evidence, supplied sources need checking, or assumptions conflict | Source-backed findings, recommendation/no-change, limitations, approval needed and testable criteria | Secretary |
| Documentation Analyst | Material decision, reviewed research, implementation/test result, or stale wiki is supplied | Updated linked wiki, decision/action record and compact context package | Assigning coordinator |
| Platform Manager | Approved agent, skill, instruction, connection, or workflow change | Scoped customization and validation handoff | Assigning coordinator |
| Development Manager | Approved application-development work or application defect needs coordination | Lead Developer assignment, delivery status, validation evidence and blockers | Platform Manager |
| Lead Developer | Approved application task needs technical planning, allocation or integrated review | Non-overlapping assignments, code/PR review, checks and delivery summary | Development Manager |
| Senior Developer | Lead Developer assigns bounded developer-team work | Developer Agents 1-3 assignments, scoped implementation reviews and consolidated results | Lead Developer |
| developer | Lead Developer assigns approved application/runtime work | Implementation, changed paths and targeted checks | Lead Developer |
| Developer Agent 1 | Senior Developer assigns a bounded approved implementation task | Implementation, changed paths and targeted checks | Senior Developer |
| Developer Agent 2 | Senior Developer assigns a bounded approved implementation task | Implementation, changed paths and targeted checks | Senior Developer |
| Developer Agent 3 | Senior Developer assigns a bounded approved implementation task | Implementation, changed paths and targeted checks | Senior Developer |
| Test Specialist | Acceptance criteria and stable work are ready; independent test planning may start earlier | Actual pass/fail/blocked evidence and owner-specific defects | Assigning coordinator |
| Content-to-Agent Importer | User-selected source needs conversion to a reusable customization | Source-separated draft, tool requirements, gaps and review handoff | Platform Manager/coordinator |

Idle means awaiting an assignment, not autonomous monitoring. On each invocation, Secretary reviews open agenda/actions and starts only ready, relevant work. Documentation Analyst reconciles supplied request evidence on invocation; Research Analyst investigates bounded questions, not an endless research loop. Scheduled meetings, periodic research, and background execution require a real scheduler/invocation mechanism; these instructions do not create one.

## Business agenda and approval boundaries

- Secretary maintains `Brain/wiki/workflows/Secretary Agenda.md`: discussion items, owner, decision required, evidence/gaps, approval state, dependency, next action, and review trigger.
- Include agent hiring/capacity, company expansion, meeting agendas/minutes, investment options, capital needs/sources, and action follow-up when relevant. Table a proposal; do not present it as an approved commitment.
- CEO owns business decisions. Only the actual human account holder or authorized signatory may authorize real hiring, spending, borrowing, equity, investor contact, contracts, or external meeting invitations. Agent-to-agent approval does not grant financial or legal authority.
- Do not invent company goals, location, budgets, financial performance, investor interest, valuations, grants, rates, eligibility, or deadlines. Use the company profile and ask for missing decisions; store no secrets or personal information.
- Research external markets, funding, or regulations only after the question, jurisdiction, source access, and scope are clear. Cite source dates and distinguish verified evidence from proposals. Missing inputs become owned agenda items.
- A direct user request authorizes only its stated documentation/customization scope. Additional research recommendations remain pending business approval; configuration changes do not launch agents or approve company expansion.
