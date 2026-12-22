---
name: sync-copilot-workspace
description: >-
  Convert a VS Code or GitHub Copilot workspace (.github/ agents, skills,
  agentic loops, instructions, prompts, and hooks) into native Antigravity
  customizations (.agents/) without modifying .github/. Use when syncing,
  migrating, or drift-checking Copilot customizations in Antigravity.
---

# Sync Copilot Workspace to Antigravity

Use the bundled zero-dependency Node.js CLI converter (`../../scripts/sync-copilot.mjs` relative to this skill folder) to convert a workspace's `.github/` Copilot customizations into native Antigravity `.agents/` files without editing, renaming, or deleting anything inside `.github/`.

## When to run

Activate this skill when the user asks to:
- Convert, bridge, migrate, or sync `.github/agents`, `.github/instructions`, `.github/prompts`, `.github/skills`, `.github/hooks`, or Copilot agentic loops into Antigravity.
- Check whether `.agents/` is out of sync with `.github/` (drift check or CI setup).
- Fix broken Antigravity subagents caused by loading `.github/agents` directly through `.agents/agents.json`.

## Procedure

1. **Locate the bundled converter script (or global CLI)**
   - If the user installed the global CLI (`copilot-to-antigravity` or `copilot-workspace-bridge`), you can invoke it directly.
   - Otherwise, resolve `scripts/sync-copilot.mjs` inside this installed plugin directory (`../../scripts/sync-copilot.mjs` from this `SKILL.md`) — never assume `scripts/sync-copilot.mjs` exists inside the target workspace:
     - **Windows (PowerShell):** `"$env:USERPROFILE\.gemini\config\plugins\copilot-workspace-bridge\scripts\sync-copilot.mjs"`
     - **macOS / Linux:** `~/.gemini/config/plugins/copilot-workspace-bridge/scripts/sync-copilot.mjs`
   - Confirm Node.js 18+ is available (`node -v`). No `npm install` is required.

2. **Preview first when requested (or when inspecting an unfamiliar repo)**
   - Run a zero-write preview:
     ```bash
     node <plugin-root>/scripts/sync-copilot.mjs --source <workspace-dir> --dry-run
     ```
   - Review the planned actions, unmapped tools, ignored Copilot-only frontmatter keys, rules over 24 KB, prompt slug disambiguations, and any `.agents/agents.json` warnings.

3. **Apply the conversion**
   - Run the converter in write mode (default `--mode copy` normalizes and copies skills; use `--mode manifest` to point `.agents/skills.json` at `.github/skills` instead):
     ```bash
     node <plugin-root>/scripts/sync-copilot.mjs --source <workspace-dir>
     ```
   - Optional flags:
     - `--check` — exit non-zero if `.agents/` is out of sync with `.github/` (ideal for CI).
     - `--mode copy|manifest` — copy normalized skill bundles (default) or reference `.github/skills` via `.agents/skills.json`.
     - `--report <path>` — write a Markdown (`.md`) or JSON (`.json`) conversion report.
     - `--emit-ci` — print a ready-to-use GitHub Actions workflow snippet (`.github/workflows/check-antigravity-sync.yml`) without writing inside `.github/`.

4. **Present the conversion report**
   - Summarize counts converted per category (agents, skills, rules, prompts, hooks, untouched workflows).
   - Call out any **Unmapped Tools** dropped from agent frontmatter, **Copilot-Only Flags Ignored**, **Rules Over 24 KB**, **Prompt Slug Collisions**, **Unmapped Hook Events**, and **Advisory Prose Tool References**.
   - Confirm `.github/` remained untouched.

5. **Smoke-test one converted agent**
   - Pick a lightweight read-only or general converted agent from `.agents/agents/<slug>.md` (or ask the user which one to test) and verify:
     - Its YAML frontmatter uses only native Antigravity tool names (`read_file`, `edit_file`, `write_file`, `run_command`, `manage_task`, `invoke_subagent`, `send_message`, `search_web`, `update_steps`).
     - Invoking it as a subagent succeeds cleanly without `unknown component: tool ... not found in registry` errors.
     - Re-running with `--check` exits `0` to confirm idempotency.

## Guardrails

- Never edit, rename, or delete any file inside `.github/`.
- Never add `.github/agents` to `.agents/agents.json`; converted agents must load from `.agents/agents/*.md`.
- Never re-add unknown or VS Code-specific tool names into generated agent `tools:` frontmatter.
