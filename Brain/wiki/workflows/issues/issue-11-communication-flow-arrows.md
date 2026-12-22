---
title: "Issue #11 Communication Flow Arrows"
type: issue-specification
status: blocked
updated: 2026-11-23
github_issue: 11
---

# Issue #11: Communication Flow Arrows

## Current scope and evidence — 2026-11-23

- [Issue #11](https://github.com/ictnet-solutions/stoiq/issues/11) remains open, according to Lead Developer's preflight. This record remains blocked on the gates below.
- Navigation regression `I11-REG-01`: at pushed `develop` head `e7dbabc1811fa3eb5fcddaec21ef446e82175dfb`, navigation stopped at line 59 because the fixture expected 8 agents but found 14; the navigation checks did not execute. The earlier tester also reported communication-flow PASS twice, connector motion PASS twice (12/0), npm PASS and a technical full-smoke PASS, not independent full-fleet sign-off.
- The developer's isolated fix changes `tests/communication-navigation.playwright.mjs`: derive expected IDs from `.github/agents/*.agent.md`, preserve navigation assertions, and use an IPC-confirmed ephemeral listener, temporary data/config, and disabled jobs and Telegram. Lead Developer reported technical review PASS.
- Test Specialist independently reported **TESTING PASSED for uncommitted working-tree bytes only**, not a commit SHA. Navigation covered the authoritative 14-agent roster and canvas/sidebar/fleet 14/14/14; flow, 12/12 connector motion, syntax, npm and diff check passed. A foreign listener on port 4397 received zero navigation requests; its owned test process was cleaned up. See [[workflows/loops/issue-11-communication-flow-fix|run record]] for the evidence boundary.
- Source branch `develop`; branch point `e7dbabc1811fa3eb5fcddaec21ef446e82175dfb`; local feature branch `fix/11-navigation-defect`; independent feature PR target `develop`. Lead preflight reported fetched `develop` unchanged, no native issue-linked branch, no matching remote ref, and no earlier candidate PR. Native linkage remains planned, not executed.
- The user authorized scoped documentation and, for Lead Developer, commit/push and feature PR subject to exact-committed-SHA independent acceptance. No candidate commit SHA, exact-SHA acceptance, verified push or PR exists in the supplied evidence. Merge, issue closure, deployment, release and cleanup are not authorized.

## Scope

Correct the stale navigation fixture without weakening directional-flow and navigation coverage. No runtime application change is claimed.

## Acceptance criteria

- Focused Playwright test passes for the exact fixture behavior.
- Applicable communication-flow regressions pass.
- Independent exact-remote-head Test Specialist evidence passes all required checks.
- Full-smoke evidence is obtained if required for the policy candidate.
- PR creation requires current independent sign-off and explicit authorization.

## Evidence and dependencies

- Request `e99e5e58-95d1-4ff0-9cc3-30bc39cbb662`, task `issue11-navigation-defect`; Development Manager coordinates, Lead Developer owns technical review and subsequent Git work, Test Specialist owns independent acceptance, and Documentation Analyst owns these wiki pages.
- Sources: `tests/communication-navigation.playwright.mjs`, `.github/agents/`, `.github/instructions/branch-release-policy.instructions.md`, the coordinator's assignment and live command-center Test Specialist result `736d2f32-d348-4966-9887-82ae2ad69da4` and preflight relay `a19fe487-b9ff-4d32-b01e-15917b3d0ed9`. The earlier tester `48654a6f-2dbd-4d41-b691-c9327707ce66` result is supplied by the coordinator; its raw result was not available in the live event window read for this update.
- Labels, original research approval, rollback plan and full ordered diagram handoffs were not supplied or independently verified. Research Analyst should verify missing source evidence through the coordinator; policy/governance changes require Platform Manager.
- Rollback for this test-only change requires Lead Developer's reviewed reversion if needed, followed by affected regression checks; no rollback has been executed.

## Historical candidate — superseded for current navigation work

The earlier `fix/11-communication-flow-arrows` candidate at `ec5f2134d121c477526bb07d0033631e4dc333b1` had **TESTING FAILED**, 7 passed / 1 failed / 4 blocked. Its wiki named `75149a3d` instead of the tested head; Playwright was absent from that isolated checkout, browser acceptance did not run, and actual ordered invocations were unverified. Its record said no PR existed for that branch. These historical failures are not erased by the later byte-only pass.
