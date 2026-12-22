---
name: github-repository-setup
description: 'Create and publish a new GitHub repository from the command line, or push an existing local repository to GitHub. Use for git init, README creation, initial commit, origin setup, main branch naming, and git push.'
argument-hint: 'Provide the local folder and GitHub remote URL, then choose new repository or existing repository.'
user-invocable: true
disable-model-invocation: false
---

# GitHub Repository Setup

Use this skill to safely publish a local project to a GitHub remote from the command line.

For this existing workspace, follow `.github/instructions/branch-release-policy.instructions.md` instead of the generic `main` initialization examples below. Never rename an existing branch to `main`: top-level development branches start at `develop`, child-issue branches start from the latest parent feature branch, and accepted top-level feature PRs target `develop`; resolve the production release branch from GitHub `default_branch` (allow only `master` or `main`) and fail closed otherwise. Release PRs require full smoke and explicit Tester/Platform Manager sign-offs for the same SHA. Tagged releases with notes follow verified authorized release merge. The new-repository examples are not a development or release workflow.

## Required Inputs

Collect or confirm:

- Local repository directory.
- GitHub remote URL.
- Whether this is a new local repository or an existing repository.
- Desired branch name, defaulting to `main`.
- Whether creating `README.md` with the project name is requested.

Do not guess a remote URL. Treat the remote as sensitive repository configuration and show it before pushing.

## Safety Checks

Run these checks before making changes:

```powershell
git --version
git status --short --branch
git remote -v
git branch --show-current
```

- Work in the requested directory only.
- Never discard changes or rewrite history.
- Do not use force-push.
- If `origin` already exists, inspect its URL and ask before changing it.
- If the directory has commits, use the existing-repository flow even if it lacks a remote.
- If GitHub authentication or permission fails, report the error and stop; do not retry destructively.

## New Repository Flow

Use this when the directory is not already a Git repository and the user wants the initial README and first commit:

```powershell
echo "# new-dev" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/ashvants/new-repo.git
git push -u origin main
```

Before running the commands, replace the example README heading and remote URL with the user's confirmed values when they differ. Prefer a structured file write or a PowerShell-compatible command that does not duplicate the heading if `README.md` already exists. If `README.md` already exists, preserve it and ask whether it should be included in the first commit.

Verify after the push:

```powershell
git status --short --branch
git remote get-url origin
git log -1 --oneline
```

## Existing Repository Flow

Use this when the directory is already a Git repository and the user wants to publish it:

```powershell
git remote add origin https://github.com/ashvants/new-dev.git
git branch -M main
git push -u origin main
```

Before running these commands:

- Confirm the current branch and whether it has commits.
- Confirm whether `origin` is absent. If it exists, do not replace it without approval.
- If the current branch is not `main`, explain that `git branch -M main` renames it and obtain confirmation if that affects other local workflows.
- Check `git status --short`; do not create an unrelated commit automatically. Ask whether to commit pending changes when needed.

Verify after the push:

```powershell
git status --short --branch
git remote get-url origin
git branch -vv
git log -1 --oneline
```

## Confirmation Gate

Before `git push`, present:

- The exact remote URL.
- The exact branch being pushed.
- The commit that will be pushed.
- Whether the push sets upstream tracking.

Proceed only after the user confirms, unless the user already gave explicit permission to execute the complete workflow in the same request.

## Completion Report

Report the selected flow, commands executed, final branch, remote URL, latest commit, and whether upstream tracking succeeded. If any command fails, include the command and concise error, then provide the safest next step without hiding the failure.
