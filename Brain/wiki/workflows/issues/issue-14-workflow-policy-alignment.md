---
title: "Issue #14 Workflow Policy Alignment"
type: issue-specification
status: in-progress
github_issue: 14
---

# Issue #14: Workflow Policy Alignment

## Scope

- Align development workspace, branch, PR, child-issue, cleanup and release rules.
- Reconcile role instructions and linked strategy documents.
- Correct Issue #11 exact-SHA test evidence.
- Link issue branches through GitHub's native Development relationship.

## Native branch link verification

On 2026-11-23, the user approved creating an additional linked branch without
deleting the existing branch. GitHub `createLinkedBranch` created
`docs/14-workflow-policy-alignment-linked` at
`7cf869f132be2b956288ed7e8e8728c2fb7a0f9e`. `gh issue develop 14 --list
--repo ictnet-solutions/stoiq` returned that branch. The existing
`docs/14-workflow-policy-alignment` branch and its dirty workspace remain
separate; the creation SHA is not acceptance of subsequent changes.

## Acceptance criteria

- Policy surfaces agree on develop/master branch roles.
- Dedicated issue workspaces are required and mismatches are refused.
- Lead Developer owns PR/conflict review; merge remains separately authorized.
- Child-branch and workspace cleanup rules are explicit.
- Stale Issue #11 evidence uses ec5f2134d121c477526bb07d0033631e4dc333b1 and TESTING FAILED.
- Policy checks pass.
- Independent exact-SHA acceptance and PR remain gated by evidence and authorization.
