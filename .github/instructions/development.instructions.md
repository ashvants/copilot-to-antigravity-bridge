---
description: "Use when modifying Node.js, JavaScript, HTML, CSS, package.json, REST endpoints, Server-Sent Events, or browser synchronization in this workspace."
name: "Local Development"
applyTo: ["**/*.mjs", "**/*.js", "**/*.html", "**/*.css", "package.json"]
---
# Local Development Rules

- Follow `.github/instructions/branch-release-policy.instructions.md`: top-level development starts from `develop` and feature PRs target `develop`; child-issue branches start from the latest parent feature branch and target that parent. Release PRs are `develop` -> the configured production branch (`master` or `main`) after full smoke PASS and explicit Tester plus Platform Manager sign-offs at the same candidate SHA, followed by verified merge, a new release tag and release notes under separate publication authority.

- Follow the issue-first delivery guidance in `.github/skills/development/SKILL.md` and the supplemental `docs/STOIQ_Development_Agent_Governance.md`. The branch/release policy controls when targets conflict; the source document does not authorize GitHub writes, merges, releases, or deployments.
- Use the existing npm scripts and Node.js runtime.
- Prefer native APIs over new dependencies.
- Keep live UI state sourced from REST or SSE events.
- Test the smallest affected command or endpoint first, then run relevant regression checks. Apply full-smoke gates to major features and agent-fleet/customization changes; do not run unrelated integrations for every small change.
- Preserve exact paths, commands, identifiers, and error text.
- Keep code accessible, responsive, and safe at input boundaries.
