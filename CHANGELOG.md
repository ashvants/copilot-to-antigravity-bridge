# Changelog

All notable changes to **Copilot Workspace Bridge** (`copilot-workspace-bridge`) are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.1.0] - 2026-12-22

Promoted via PR [#4](https://github.com/ashvants/copilot-to-antigravity-bridge/pull/4) (`develop` -> `main`, commit `206e9eb`, tag `v1.1.0`).

### Added
- **One-command zero-dependency CLI** ([Issue #2](https://github.com/ashvants/copilot-to-antigravity-bridge/issues/2), PR [#3](https://github.com/ashvants/copilot-to-antigravity-bridge/pull/3)):
  - Added `package.json` with zero runtime dependencies and `bin` entries exposing both `copilot-to-antigravity` and `copilot-workspace-bridge`.
  - Supports one-command execution inside any target repository via `copilot-to-antigravity` (global install) or zero-install `npx github:ashvants/copilot-to-antigravity-bridge`.
  - Added optional positional `[target-dir]` argument (equivalent to `--source <dir>`, defaulting to `.`).
- **Expanded integration tests** (`tests/sync-copilot.test.mjs`, 12/12 passing):
  - Added external-`cwd` execution test reproducing running the converter from inside a separate target repository with `--source .` and positional directory arguments.
  - Added `package.json` zero-dependency `bin` metadata verification test.

### Fixed
- **`MODULE_NOT_FOUND` confusion when running from target repositories** ([Issue #2](https://github.com/ashvants/copilot-to-antigravity-bridge/issues/2), PR [#3](https://github.com/ashvants/copilot-to-antigravity-bridge/pull/3)):
  - Updated `README.md`, `skills/sync-copilot-workspace/SKILL.md`, and CLI `--help` to explicitly show installed-plugin script paths for Windows (PowerShell) and macOS/Linux, and clarified that `agy plugin install` is a one-time global installation (not run per target repository).
- **Self-contained `--emit-ci` workflow** ([Issue #2](https://github.com/ashvants/copilot-to-antigravity-bridge/issues/2), PR [#3](https://github.com/ashvants/copilot-to-antigravity-bridge/pull/3)):
  - Updated `buildCiWorkflowSnippet()` in `scripts/sync-copilot.mjs` so the generated `.github/workflows/check-antigravity-sync.yml` workflow checks out `ashvants/copilot-to-antigravity-bridge` into `.tmp-copilot-bridge` and runs `node .tmp-copilot-bridge/scripts/sync-copilot.mjs --source . --check`, removing the requirement for target repositories to vendor `scripts/sync-copilot.mjs`.
- **Symlinked `bin` entry detection on Windows/macOS/Linux** (PR [#3](https://github.com/ashvants/copilot-to-antigravity-bridge/pull/3)):
  - Updated direct-execution detection in `scripts/sync-copilot.mjs` to resolve real paths via `fs.realpathSync` so global `npm` / `npx` shims always invoke `main()`.

### Verification
- `node --test`: 12/12 passed (0 failures, zero external runtime dependencies).
- `agy plugin validate --strict .`: passed with 0 errors and 0 warnings.
- Live conversion + `--check` verified against `stoiq-antigravity` (40 `.agents/` files created, 0 unmapped tools, `.github/` untouched).

---

## [1.0.0] - 2026-12-22

Initial public release promoted via PR [#1](https://github.com/ashvants/copilot-to-antigravity-bridge/pull/1) (`develop` -> `main`, commit `8ba3cf2`, tag `v1.0.0`).

### Added
- **Zero-dependency Node.js 18+ ESM converter (`scripts/sync-copilot.mjs`)** converting all 6 Copilot `.github/` customization surfaces into native Antigravity `.agents/` files without modifying `.github/`:
  - Custom Agents (`.github/agents/*.agent.md` -> `.agents/agents/<slug>.md`) with native tool mapping, safe omission and reporting of unmapped/VS Code/MCP tools, `mainAgent` / `subagent` handling, Copilot-only key stripping, delegation tracking, and stale `.agents/agents.json` cleanup.
  - Skills & Agentic Loops (`.github/skills/<name>/` -> `.agents/skills/<name>/` in `copy` mode or `.agents/skills.json` in `manifest` mode) preserving bundled `references/`, `scripts/`, and `assets/`.
  - Instructions (`.github/copilot-instructions.md` & `.github/instructions/*.instructions.md` -> `.agents/rules/*.md`) mapping `always_on`, comma-separated quoted `globs` (with simple `{a,b}` brace expansion), `model_decision`, and `manual` triggers, plus 24,000-byte rule-size warnings.
  - Prompts (`.github/prompts/*.prompt.md` -> `.agents/skills/<slug>/SKILL.md`) with automatic slug collision disambiguation (`prompt-<slug>`), `agent:` delegation callouts, and relative link rewriting.
  - Copilot Hooks (`.github/hooks/*.json` -> `.agents/hooks.json`) with relative `./...` paths and unmapped event reporting.
  - Untouched GitHub Actions workflows (`.github/workflows/*.yml`) plus `--emit-ci` PR drift-check snippet generation.
- **CLI flags:** `--source <dir>`, `--dry-run`, `--check`, `--mode copy|manifest`, `--emit-ci`, `--report <path>`, and `--help`.
- **Bundled Antigravity plugin package:** `plugin.json` manifest, `skills/sync-copilot-workspace/SKILL.md`, 256×256 square `assets/logo.svg`, MIT `LICENSE`, `README.md`, `tests/sync-copilot.test.mjs`, and `.github/workflows/validate.yml`.

### Verification
- `node --test`: 10/10 passed.
- `agy plugin validate --strict .`: passed with 0 errors and 0 warnings.
- Live converted subagent smoke test (`agy --agent research-analyst`) completed cleanly without unknown-tool registry errors.

[1.1.0]: https://github.com/ashvants/copilot-to-antigravity-bridge/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/ashvants/copilot-to-antigravity-bridge/releases/tag/v1.0.0
