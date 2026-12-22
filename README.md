# Copilot Workspace Bridge

**Copilot Workspace Bridge** (`copilot-workspace-bridge`) is a zero-dependency Antigravity plugin and Node.js CLI that converts a VS Code / GitHub Copilot workspace customization setup (`.github/`) into native Antigravity customizations (`.agents/`) **without modifying `.github/`**.

- **Non-destructive:** Never edits, renames, or deletes anything inside `.github/`.
- **Zero runtime dependencies:** Plain Node.js 18+ ESM (`scripts/sync-copilot.mjs`) — no `npm install`.
- **Fail-safe tool mapping:** Drops unknown, VS Code-specific, or custom MCP tool names from generated agent frontmatter so Antigravity subagents never hang or fail on unknown tools, and records every dropped tool in the conversion report.
- **Deterministic & idempotent:** Repeated runs produce byte-identical output and support CI drift checks via `--check`.

---

## What It Converts

| Copilot Source (`.github/`) | Antigravity Output (`.agents/`) | Conversion Details |
| --- | --- | --- |
| **Custom Agents**<br>`.github/agents/*.agent.md` | `.agents/agents/<slug>.md` | Preserves `name`, `description`, and Markdown body. Maps Copilot `tools:` grants to native Antigravity tools (deduplicated & sorted), sets `mainAgent` (`false` when `user-invocable: false`) and `subagent: true`, strips Copilot-only keys (`user-invocable`, `disable-model-invocation`, `handoffs`, `target`), omits Copilot `agents:` name lists (recording delegations in the report), and cleans stale `.agents/agents.json` pointers to `.github/agents`. |
| **Skills & Agentic Loops**<br>`.github/skills/<name>/SKILL.md` + `references/`, `scripts/`, `assets/` | `.agents/skills/<name>/` *(copy mode)* or `.agents/skills.json` *(manifest mode)* | Preserves full multi-stage skill bundles including references, scripts, and assets. Normalizes `name` to match the folder name, ensures non-empty `description`, and flags Copilot-only frontmatter (`disable-model-invocation`, `user-invocable`, `argument-hint`) plus `{{input}}` template placeholders. |
| **Instructions**<br>`.github/copilot-instructions.md` & `.github/instructions/*.instructions.md` | `.agents/rules/copilot-instructions.md` & `.agents/rules/<slug>.md` | Maps `copilot-instructions.md` and wildcard `applyTo: "**"` / `["**"]` to `trigger: always_on`; specific `applyTo` strings/arrays (with simple `{a,b}` brace expansion) to `trigger: glob` with a **single comma-separated quoted `globs:` string**; description-only to `trigger: model_decision`; neither to `trigger: manual`. Flags any rule exceeding Antigravity's 24,000-byte per-file limit. |
| **Prompts**<br>`.github/prompts/*.prompt.md` | `.agents/skills/<slug>/SKILL.md` | Converts prompts into `/slash` skills with automatic collision disambiguation (`prompt-<slug>` when a skill with the same slug exists). Prepends an explicit delegation callout when `agent:` is set and rewrites relative links (`../skills/...`, `../instructions/...`, `../agents/...`, `../copilot-instructions.md`). |
| **Copilot Hooks**<br>`.github/hooks/*.json` | `.agents/hooks.json` | Maps supported lifecycle events (`sessionStart` -> `SessionStart`, `userPromptSubmitted`/`preInvocation` -> `PreInvocation`, `postInvocation` -> `PostInvocation`, `preToolUse` -> `PreToolUse`, `postToolUse` -> `PostToolUse`, `agentStop`/`stop` -> `Stop`) with relative `./...` script paths and flags unmapped events. |
| **GitHub Actions Workflows**<br>`.github/workflows/*.yml` | *(Untouched)* | Left intact inside `.github/workflows/` (they execute on GitHub runners, not inside Antigravity). Pass `--emit-ci` to print a ready-to-use PR drift-check workflow snippet. |

### Tool Mapping Reference

| Copilot `tools:` Grant | Native Antigravity Tools |
| --- | --- |
| `read`, `search`, `find`, `grep`, `glob`, `list` | `read_file` |
| `edit`, `write`, `create` | `edit_file`, `write_file` |
| `execute`, `run`, `terminal`, `bash`, `shell` | `run_command`, `manage_task` |
| `agent`, `subagent` | `invoke_subagent`, `send_message` |
| `web`, `fetch`, `search_web` | `search_web` |
| `todo` | `update_steps` |
| Unknown / VS Code / MCP tools | **Omitted** from `tools:` and listed under **Unmapped Tools** |

### Honest Limitations

- **Unmapped tools are dropped, not simulated:** VS Code-specific or custom MCP tool names (for example `vscode`, `github/issue_read`, `problems`) are omitted from generated agent frontmatter so subagents stay healthy; configure equivalent Antigravity MCP servers separately if needed.
- **Prose is never auto-rewritten:** If an agent or instruction body mentions Copilot tool names in prose (such as `` `execute` `` or `` `write_agent` ``), the converter leaves the prose intact and lists those files under **Advisory: Prose References to Copilot Tool Names**.
- **Hook payload differences:** Copilot hook scripts expecting Copilot-specific `stdin`/`stdout` JSON fields may need adaptation to Antigravity's camelCase hook contract (`hooks.json`).
- **24 KB rule limit:** Antigravity truncates single rule files above 24,000 bytes; oversized rules are flagged in the report rather than split automatically.
- **Template placeholders (`{{input}}`):** Skills or prompts containing `{{input}}` are preserved and flagged for manual review because Antigravity skills receive user input conversationally.

---

## Installation

### Option 1: Install from GitHub with Antigravity CLI (Recommended)

Requires Node.js 18+ and the [Antigravity CLI (`agy`)](https://antigravity.google/docs/install).

```bash
# Run once from your development folder (this is a one-time global install — do not re-run per target repo)
git clone https://github.com/ashvants/copilot-to-antigravity-bridge.git
agy plugin validate --strict ./copilot-to-antigravity-bridge
agy plugin install ./copilot-to-antigravity-bridge
agy plugin list
```

> **Windows tip:** If `agy` is not on your `PATH`, invoke `& "$env:USERPROFILE\.gemini\bin\agy.exe"` or add `%USERPROFILE%\.gemini\bin` to your user `PATH`. If you are already inside the cloned `copilot-to-antigravity-bridge` folder, pass `.` instead of `./copilot-to-antigravity-bridge`.

Once installed, open any repository with a `.github/` folder in Antigravity and invoke `/sync-copilot-workspace` in chat, or click one of the starter prompts on the plugin's detail page.

### Option 2: Manual Copy (without `agy` CLI)

Clone or download the repository directly into your global Antigravity plugins directory:

- **Windows (PowerShell):**
  ```powershell
  git clone https://github.com/ashvants/copilot-to-antigravity-bridge.git "$env:USERPROFILE\.gemini\config\plugins\copilot-workspace-bridge"
  ```
- **macOS / Linux:**
  ```bash
  git clone https://github.com/ashvants/copilot-to-antigravity-bridge.git ~/.gemini/config/plugins/copilot-workspace-bridge
  ```

### Option 3: Antigravity Marketplace *(Coming Soon)*

> **Pending Marketplace approval:** Once approved in the official Antigravity Marketplace partner catalog, you will be able to install directly via CLI or open the plugin card in the Antigravity App:
>
> - **Antigravity App deep link:** `antigravity://customizations/marketplaces/antigravity-plugins-partners/plugins/copilot-workspace-bridge` *(short link: `antigravity://plugin/copilot-workspace-bridge?marketplace=antigravity-plugins-partners`)*
> - **Antigravity CLI:**
>   ```bash
>   agy plugin install copilot-workspace-bridge@antigravity-plugins-partners
>   ```
> - **Need Antigravity?** [Download Antigravity](https://antigravity.google/download)

---

## CLI Usage

Convert an entire repository (`.github/` -> `.agents/`) in **one command** with Node.js 18+ and zero external dependencies.

### One-Command Global CLI (Recommended for Terminal Use)

Install the zero-dependency CLI once globally (exposes both `copilot-to-antigravity` and `copilot-workspace-bridge`):

```bash
# Install once from GitHub (or from your local installed plugin folder)
npm install -g github:ashvants/copilot-to-antigravity-bridge
```

Then run a single command inside **any** target repository to convert everything (`.github/agents`, `.github/skills`, `.github/instructions`, `.github/prompts`, `.github/hooks`) without touching `.github/`:

```bash
# Convert the current repository in one command
copilot-to-antigravity

# Preview without writing files
copilot-to-antigravity --dry-run

# Verify .agents/ is in sync with .github/
copilot-to-antigravity --check

# Or pass a target path directly
copilot-to-antigravity /path/to/your-repo
```

### One-Command Zero-Install (`npx`)

Run from inside any repository without installing anything globally:

```bash
npx github:ashvants/copilot-to-antigravity-bridge
npx github:ashvants/copilot-to-antigravity-bridge --dry-run
npx github:ashvants/copilot-to-antigravity-bridge --check
```

### Direct Node.js Invocation (No `npm` Required)

Because `scripts/sync-copilot.mjs` lives inside the **installed plugin directory** (not inside your target repository), reference the installed plugin path when running directly with `node`:

#### Windows (PowerShell) — run from inside any target repository

```powershell
$bridge = "$env:USERPROFILE\.gemini\config\plugins\copilot-workspace-bridge\scripts\sync-copilot.mjs"

# Preview planned changes and conversion report without writing any files
node $bridge --source . --dry-run

# Convert .github/ into .agents/ (default --mode copy; never modifies .github/)
node $bridge --source .

# Use manifest mode for skills (.agents/skills.json -> .github/skills)
node $bridge --source . --mode manifest

# Check for drift in CI or locally (exits 0 when in sync, 1 when out of sync)
node $bridge --source . --check

# Write a Markdown or JSON conversion report to disk
node $bridge --source . --report sync-report.md
node $bridge --source . --report sync-report.json

# Output a ready-to-use GitHub Actions workflow snippet (never modifies .github/)
node $bridge --source . --emit-ci
```

#### macOS / Linux — run from inside any target repository

```bash
BRIDGE="$HOME/.gemini/config/plugins/copilot-workspace-bridge/scripts/sync-copilot.mjs"

# Preview planned changes and conversion report without writing any files
node "$BRIDGE" --source . --dry-run

# Convert .github/ into .agents/ (default --mode copy; never modifies .github/)
node "$BRIDGE" --source .

# Check for drift (exits 0 when in sync, 1 when out of sync)
node "$BRIDGE" --source . --check
```

> Running directly from a local clone of `copilot-to-antigravity-bridge`? Use `node scripts/sync-copilot.mjs /path/to/target-repo`.

### Flags

| Flag | Description |
| --- | --- |
| `--source <dir>` | Target repository root containing `.github/` (default: `.`). |
| `--dry-run` | Print planned file actions and the full conversion report with zero filesystem writes. |
| `--check` | Verify `.agents/` matches `.github/` byte-for-byte without writing files; exits `1` on drift. |
| `--mode copy\|manifest` | `copy` (default) normalizes and copies `.github/skills/*` into `.agents/skills/`; `manifest` points `.agents/skills.json` at `.github/skills`. |
| `--emit-ci` | Print a ready-to-use `.github/workflows/check-antigravity-sync.yml` snippet without writing inside `.github/`. |
| `--report <path>` | Write the conversion report as Markdown (`.md`) or JSON (`.json`). Ignored on disk during `--dry-run`. |
| `-h`, `--help` | Print CLI usage help. |

---

## CI Integration Example

Keep `.agents/` automatically synchronized with `.github/` on pull requests by adding `.github/workflows/check-antigravity-sync.yml` (or printing it with `--emit-ci`). The workflow checks out `ashvants/copilot-to-antigravity-bridge` into `.tmp-copilot-bridge`, so you do not need to copy `sync-copilot.mjs` into your target repository:

```yaml
name: Check Antigravity Sync

on:
  pull_request:
    paths:
      - ".github/**"
      - ".agents/**"
  workflow_dispatch:

jobs:
  check-sync:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Checkout Copilot Workspace Bridge
        uses: actions/checkout@v4
        with:
          repository: ashvants/copilot-to-antigravity-bridge
          ref: main
          path: .tmp-copilot-bridge

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"

      - name: Verify .agents/ is in sync with .github/
        run: node .tmp-copilot-bridge/scripts/sync-copilot.mjs --source . --check
```

---

## Development & Testing

```bash
# Run the built-in Node.js test suite (zero dependencies)
node --test

# Validate the plugin strictly with Antigravity CLI
agy plugin validate --strict .
```

## Release Notes

See [CHANGELOG.md](./CHANGELOG.md) for full release notes, issue/PR traceability, and verification details:

- **v1.1.0** — Added one-command CLI (`copilot-to-antigravity` / `copilot-workspace-bridge` / `npx github:ashvants/copilot-to-antigravity-bridge`), positional `[target-dir]`, symlink-safe CLI entrypoint, self-contained `--emit-ci` workflow, and multi-platform installed-plugin CLI docs ([Issue #2](https://github.com/ashvants/copilot-to-antigravity-bridge/issues/2), PR [#3](https://github.com/ashvants/copilot-to-antigravity-bridge/pull/3), PR [#4](https://github.com/ashvants/copilot-to-antigravity-bridge/pull/4)).
- **v1.0.0** — Initial zero-dependency Antigravity plugin and Node.js 18+ converter across all 6 `.github/` -> `.agents/` surfaces (PR [#1](https://github.com/ashvants/copilot-to-antigravity-bridge/pull/1)).

## License

[MIT](./LICENSE) — Copyright (c) 2026 Ashneil Singh
