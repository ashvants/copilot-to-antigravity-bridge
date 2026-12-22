import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  RULE_BYTE_LIMIT,
  expandSimpleBraces,
  parseFrontmatter,
  syncCopilotWorkspace,
} from '../scripts/sync-copilot.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLI_PATH = path.resolve(__dirname, '..', 'scripts', 'sync-copilot.mjs');

function makeTempDir(prefix = 'cwb-test-') {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function writeFiles(rootDir, files) {
  for (const [rel, content] of Object.entries(files)) {
    const full = path.join(rootDir, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content, 'utf8');
  }
}

function snapshotDir(rootDir) {
  if (!fs.existsSync(rootDir)) return {};
  const result = {};
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      const rel = path.relative(rootDir, full).split(path.sep).join('/');
      if (entry.isDirectory()) {
        walk(full);
      } else {
        result[rel] = fs.readFileSync(full, 'utf8');
      }
    }
  };
  walk(rootDir);
  return result;
}

function runCli(args) {
  return spawnSync(process.execPath, [CLI_PATH, ...args], {
    encoding: 'utf8',
  });
}

describe('YAML frontmatter and glob helpers', () => {
  it('parses quoted, unquoted, inline arrays, block arrays, and folded scalars', () => {
    const md = `---
name: "Development Manager"
description: >-
  Coordinates code delivery
  and validation gates.
tools: [agent, execute, read, search]
agents: [Platform Manager, "Lead Developer", test-specialist]
applyTo:
  - "**/*.ts"
  - "**/*.tsx"
user-invocable: false
---

Body line 1.
`;
    const parsed = parseFrontmatter(md);
    assert.equal(parsed.hasFrontmatter, true);
    assert.equal(parsed.data.name, 'Development Manager');
    assert.equal(parsed.data.description, 'Coordinates code delivery and validation gates.');
    assert.deepEqual(parsed.data.tools, ['agent', 'execute', 'read', 'search']);
    assert.deepEqual(parsed.data.agents, ['Platform Manager', 'Lead Developer', 'test-specialist']);
    assert.deepEqual(parsed.data.applyTo, ['**/*.ts', '**/*.tsx']);
    assert.equal(parsed.data['user-invocable'], false);
    assert.match(parsed.body, /Body line 1\./);
  });

  it('expands simple brace globs cleanly', () => {
    assert.deepEqual(expandSimpleBraces('**/*.{ts,tsx,mjs}'), [
      '**/*.ts',
      '**/*.tsx',
      '**/*.mjs',
    ]);
    assert.deepEqual(expandSimpleBraces('src/*.js'), ['src/*.js']);
  });
});

describe('Surface A: Custom agents & unmapped tool safety', () => {
  it('maps Copilot tools, drops unmapped tools safely, handles delegations and user-invocable', () => {
    const tmp = makeTempDir();
    try {
      writeFiles(tmp, {
        '.github/agents/Lead-Reviewer.agent.md': `---
name: "Lead Reviewer"
description: "Reviews pull requests and delegates checks."
tools: [read, search, edit, execute, agent, web, todo, vscode, github/issue_read, custom_mcp_tool]
agents: [Secretary, "Test Specialist"]
user-invocable: true
disable-model-invocation: false
target: vscode
handoffs:
  - label: Fix
    agent: developer
---

Use \`execute\` and \`read\` carefully before signing off.
`,
        '.github/agents/internal-helper.agent.md': `---
name: "Internal Helper"
description: "Background helper only."
tools: [find, grep, glob, list, write, create, terminal, bash, shell, fetch]
user-invocable: false
---

Internal helper body.
`,
        '.agents/agents.json': JSON.stringify(
          { entries: [{ path: '.github/agents' }] },
          null,
          2
        ),
      });

      const { report } = syncCopilotWorkspace({ source: tmp });

      assert.equal(report.counts.agents, 2);
      assert.equal(report.unmappedTools.length, 3);
      assert.deepEqual(
        report.unmappedTools.map((u) => u.tool).sort(),
        ['custom_mcp_tool', 'github/issue_read', 'vscode']
      );
      assert.equal(report.agentDelegations.length, 1);
      assert.deepEqual(report.agentDelegations[0].targets, ['Secretary', 'Test Specialist']);

      // Converted Lead Reviewer agent
      const leadRaw = fs.readFileSync(path.join(tmp, '.agents/agents/lead-reviewer.md'), 'utf8');
      const leadParsed = parseFrontmatter(leadRaw);
      assert.equal(leadParsed.data.name, 'Lead Reviewer');
      assert.equal(leadParsed.data.mainAgent, true);
      assert.equal(leadParsed.data.subagent, true);
      assert.equal(leadParsed.data.agents, undefined);
      assert.equal(leadParsed.data['user-invocable'], undefined);
      assert.equal(leadParsed.data['disable-model-invocation'], undefined);
      assert.equal(leadParsed.data.target, undefined);
      assert.equal(leadParsed.data.handoffs, undefined);
      assert.deepEqual(leadParsed.data.tools, [
        'edit_file',
        'invoke_subagent',
        'manage_task',
        'read_file',
        'run_command',
        'search_web',
        'send_message',
        'update_steps',
        'write_file',
      ]);
      // Ensure unmapped tools NEVER appear in frontmatter
      assert.ok(!leadRaw.includes('github/issue_read'));
      assert.ok(!leadRaw.includes('custom_mcp_tool'));
      // Ensure prose is preserved verbatim (not rewritten) and flagged as advisory
      assert.match(leadParsed.body, /Use `execute` and `read` carefully/);
      assert.ok(
        report.proseToolReferences.some(
          (p) => p.file === '.github/agents/Lead-Reviewer.agent.md' && p.tools.includes('execute')
        )
      );

      // Internal helper has mainAgent: false
      const helperRaw = fs.readFileSync(path.join(tmp, '.agents/agents/internal-helper.md'), 'utf8');
      const helperParsed = parseFrontmatter(helperRaw);
      assert.equal(helperParsed.data.mainAgent, false);
      assert.equal(helperParsed.data.subagent, true);
      assert.deepEqual(helperParsed.data.tools, [
        'edit_file',
        'manage_task',
        'read_file',
        'run_command',
        'search_web',
        'write_file',
      ]);

      // Broken .agents/agents.json pointing to .github/agents was warned and cleaned up
      assert.equal(fs.existsSync(path.join(tmp, '.agents/agents.json')), false);
      assert.ok(report.warnings.some((w) => w.file === '.agents/agents.json'));
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});

describe('Surface B: Skills & agentic loops (copy and manifest modes)', () => {
  it('copies complete skill bundles, normalizes frontmatter, and flags Copilot-only keys and {{input}}', () => {
    const tmp = makeTempDir();
    try {
      writeFiles(tmp, {
        '.github/skills/code-develop-loop/SKILL.md': `---
name: wrong-name
description: Run the full code develop loop.
disable-model-invocation: true
user-invocable: true
argument-hint: "Provide issue number"
---

Run loop for {{input}}.
See [contract](references/contract.md).
`,
        '.github/skills/code-develop-loop/references/contract.md': '# Contract\n',
        '.github/skills/code-develop-loop/scripts/report.ps1': 'Write-Output "ok"\n',
        '.github/skills/code-develop-loop/assets/diagram.txt': 'A -> B\n',
      });

      const { report } = syncCopilotWorkspace({ source: tmp, mode: 'copy' });
      assert.equal(report.counts.skills, 1);

      const skillOut = fs.readFileSync(
        path.join(tmp, '.agents/skills/code-develop-loop/SKILL.md'),
        'utf8'
      );
      const parsed = parseFrontmatter(skillOut);
      assert.equal(parsed.data.name, 'code-develop-loop');
      assert.equal(parsed.data.description, 'Run the full code develop loop.');
      assert.equal(parsed.data['user-invocable'], undefined);
      assert.equal(parsed.data['argument-hint'], undefined);

      // Bundled references, scripts, assets preserved
      assert.equal(
        fs.readFileSync(
          path.join(tmp, '.agents/skills/code-develop-loop/references/contract.md'),
          'utf8'
        ),
        '# Contract\n'
      );
      assert.equal(
        fs.existsSync(path.join(tmp, '.agents/skills/code-develop-loop/scripts/report.ps1')),
        true
      );
      assert.equal(
        fs.existsSync(path.join(tmp, '.agents/skills/code-develop-loop/assets/diagram.txt')),
        true
      );

      // Flagged Copilot-only keys and {{input}} placeholder
      const flaggedKeys = report.ignoredFlags
        .filter((f) => f.surface === 'skill')
        .map((f) => f.key)
        .sort();
      assert.deepEqual(flaggedKeys, [
        'argument-hint',
        'disable-model-invocation',
        'user-invocable',
      ]);
      assert.deepEqual(report.templatePlaceholders[0].placeholders, ['{{input}}']);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('points .agents/skills.json at .github/skills in manifest mode without copying skill folders', () => {
    const tmp = makeTempDir();
    try {
      writeFiles(tmp, {
        '.github/skills/caveman/SKILL.md': `---
name: caveman
description: Concise responses.
---

Be brief.
`,
      });

      const { report } = syncCopilotWorkspace({ source: tmp, mode: 'manifest' });
      assert.equal(report.counts.skills, 1);
      assert.equal(fs.existsSync(path.join(tmp, '.agents/skills/caveman/SKILL.md')), false);

      const manifest = JSON.parse(
        fs.readFileSync(path.join(tmp, '.agents/skills.json'), 'utf8')
      );
      assert.deepEqual(manifest.entries, [{ path: '.github/skills' }]);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});

describe('Surface C: Instructions -> Rules and 24 KB limit check', () => {
  it('maps always_on, glob (string & array & braces), model_decision, manual, and flags >24KB', () => {
    const tmp = makeTempDir();
    try {
      const hugeBody = 'A'.repeat(RULE_BYTE_LIMIT + 500);
      writeFiles(tmp, {
        '.github/copilot-instructions.md': '# Repo Rules\n\nFollow repo conventions.\n',
        '.github/instructions/global-wildcard.instructions.md': `---
name: Global Wildcard
applyTo: ["**"]
description: Applies everywhere
---

Always active.
`,
        '.github/instructions/frontend.instructions.md': `---
name: Frontend
applyTo: ["src/**/*.{ts,tsx}", "styles/*.css"]
description: Frontend standards
---

Use semantic HTML.
`,
        '.github/instructions/model-based.instructions.md': `---
description: Use when writing SQL migrations
---

Never drop columns directly.
`,
        '.github/instructions/manual-only.instructions.md': `---
name: Release Checklist
---

Manual release checklist.
`,
        '.github/instructions/oversized.instructions.md': `---
applyTo: "**"
---

${hugeBody}
`,
      });

      const { report } = syncCopilotWorkspace({ source: tmp });
      assert.equal(report.counts.rules, 6);

      // copilot-instructions.md -> always_on
      const copilotRule = parseFrontmatter(
        fs.readFileSync(path.join(tmp, '.agents/rules/copilot-instructions.md'), 'utf8')
      );
      assert.equal(copilotRule.data.trigger, 'always_on');

      // applyTo: ["**"] -> always_on
      const wildcardRule = parseFrontmatter(
        fs.readFileSync(path.join(tmp, '.agents/rules/global-wildcard.md'), 'utf8')
      );
      assert.equal(wildcardRule.data.trigger, 'always_on');
      assert.equal(wildcardRule.data.globs, undefined);

      // applyTo array with braces -> single comma-separated string globs (NOT YAML array)
      const frontendRaw = fs.readFileSync(
        path.join(tmp, '.agents/rules/frontend.md'),
        'utf8'
      );
      const frontendRule = parseFrontmatter(frontendRaw);
      assert.equal(frontendRule.data.trigger, 'glob');
      assert.equal(typeof frontendRule.data.globs, 'string');
      assert.equal(frontendRule.data.globs, 'src/**/*.ts, src/**/*.tsx, styles/*.css');
      assert.match(frontendRaw, /globs: "src\/\*\*\/\*\.ts, src\/\*\*\/\*\.tsx, styles\/\*\.css"/);

      // No applyTo + description -> model_decision
      const modelRule = parseFrontmatter(
        fs.readFileSync(path.join(tmp, '.agents/rules/model-based.md'), 'utf8')
      );
      assert.equal(modelRule.data.trigger, 'model_decision');
      assert.equal(modelRule.data.description, 'Use when writing SQL migrations');

      // Neither -> manual
      const manualRule = parseFrontmatter(
        fs.readFileSync(path.join(tmp, '.agents/rules/manual-only.md'), 'utf8')
      );
      assert.equal(manualRule.data.trigger, 'manual');

      // Oversized rule flagged
      assert.equal(report.rulesOver24KB.length, 1);
      assert.equal(report.rulesOver24KB[0].output, '.agents/rules/oversized.md');
      assert.ok(report.rulesOver24KB[0].bytes > RULE_BYTE_LIMIT);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});

describe('Surface D: Prompts -> Skills with delegation, collision disambiguation, and link rewriting', () => {
  it('converts prompts, disambiguates collisions, prepends agent delegation, and rewrites relative links', () => {
    const tmp = makeTempDir();
    try {
      writeFiles(tmp, {
        '.github/agents/Platform-Manager.agent.md': `---
name: "Platform Manager"
description: Manages platform.
tools: [read]
---

Platform manager body.
`,
        '.github/instructions/branch-policy.instructions.md': `---
applyTo: "**"
---

Branch policy.
`,
        '.github/skills/deploy/SKILL.md': `---
name: deploy
description: Existing deploy skill.
---

Deploy skill body.
`,
        '.github/prompts/deploy.prompt.md': `---
name: "Deploy"
description: "Run guarded deployment workflow."
agent: "Platform Manager"
argument-hint: "target env"
---

Follow [deploy skill](../skills/deploy/SKILL.md), [branch policy](../instructions/branch-policy.instructions.md), and [PM](../agents/Platform-Manager.agent.md#section).
`,
        '.github/prompts/review.prompt.md': `---
agent: "Platform Manager"
---

Review the current branch using [repo rules](../copilot-instructions.md).
`,
      });

      const { report } = syncCopilotWorkspace({ source: tmp });
      assert.equal(report.counts.prompts, 2);
      assert.equal(report.promptCollisions.length, 1);
      assert.equal(report.promptCollisions[0].originalSlug, 'deploy');
      assert.equal(report.promptCollisions[0].assignedSlug, 'prompt-deploy');

      const deployPromptOut = fs.readFileSync(
        path.join(tmp, '.agents/skills/prompt-deploy/SKILL.md'),
        'utf8'
      );
      const parsedDeploy = parseFrontmatter(deployPromptOut);
      assert.equal(parsedDeploy.data.name, 'prompt-deploy');
      assert.equal(parsedDeploy.data.description, 'Run guarded deployment workflow.');
      assert.match(
        parsedDeploy.body.trimStart(),
        /^> \*\*Delegation:\*\* Invoke or delegate this workflow to the `Platform Manager` agent\./
      );
      assert.match(parsedDeploy.body, /\(\.\.\/deploy\/SKILL\.md\)/);
      assert.match(parsedDeploy.body, /\(\.\.\/\.\.\/rules\/branch-policy\.md\)/);
      assert.match(parsedDeploy.body, /\(\.\.\/\.\.\/agents\/platform-manager\.md#section\)/);

      // Non-colliding prompt derives description from first sentence and rewrites ../copilot-instructions.md
      const reviewPromptOut = fs.readFileSync(
        path.join(tmp, '.agents/skills/review/SKILL.md'),
        'utf8'
      );
      const parsedReview = parseFrontmatter(reviewPromptOut);
      assert.equal(parsedReview.data.name, 'review');
      assert.match(parsedReview.data.description, /Review the current branch/);
      assert.match(parsedReview.body, /\(\.\.\/\.\.\/rules\/copilot-instructions\.md\)/);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});

describe('Surface E & F: Hooks conversion and untouched GitHub Actions workflows', () => {
  it('maps supported Copilot hooks, flags unmapped events, and never modifies .github/workflows', () => {
    const tmp = makeTempDir();
    try {
      const workflowYaml = 'name: CI\non: [push]\njobs:\n  test:\n    runs-on: ubuntu-latest\n';
      writeFiles(tmp, {
        '.github/hooks/guardrails.json': JSON.stringify(
          {
            version: 1,
            hooks: {
              sessionStart: [{ type: 'command', bash: 'scripts/init.sh', timeoutSec: 15 }],
              preToolUse: [
                {
                  type: 'command',
                  command: 'node scripts/check-tool.mjs',
                  matcher: 'execute|edit',
                  timeoutSec: 10,
                },
              ],
              agentStop: [{ type: 'command', command: './scripts/verify.sh' }],
              errorOccurred: [{ type: 'command', command: './scripts/on-error.sh' }],
            },
          },
          null,
          2
        ),
        '.github/workflows/ci.yml': workflowYaml,
      });

      const { report } = syncCopilotWorkspace({ source: tmp, emitCi: true });
      assert.equal(report.counts.hooks, 3);
      assert.equal(report.counts.workflowsUntouched, 1);
      assert.deepEqual(report.unmappedHookEvents, [
        { file: '.github/hooks/guardrails.json', event: 'errorOccurred' },
      ]);

      const hooksJson = JSON.parse(
        fs.readFileSync(path.join(tmp, '.agents/hooks.json'), 'utf8')
      );
      assert.equal(hooksJson.guardrails.enabled, true);
      assert.deepEqual(hooksJson.guardrails.SessionStart, [
        { type: 'command', command: './scripts/init.sh', timeout: 15 },
      ]);
      assert.deepEqual(hooksJson.guardrails.PreToolUse, [
        {
          matcher: 'run_command|manage_task|edit_file|write_file',
          hooks: [{ type: 'command', command: 'node ./scripts/check-tool.mjs', timeout: 10 }],
        },
      ]);
      assert.deepEqual(hooksJson.guardrails.Stop, [
        { type: 'command', command: './scripts/verify.sh' },
      ]);

      // Workflows left untouched even with --emit-ci
      assert.equal(fs.readFileSync(path.join(tmp, '.github/workflows/ci.yml'), 'utf8'), workflowYaml);
      assert.equal(
        fs.existsSync(path.join(tmp, '.github/workflows/check-antigravity-sync.yml')),
        false
      );
      assert.match(report.ciWorkflowSnippet, /repository:\s+ashvants\/copilot-to-antigravity-bridge/);
      assert.match(
        report.ciWorkflowSnippet,
        /node \.tmp-copilot-bridge\/scripts\/sync-copilot\.mjs --source \. --check/
      );
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});

describe('Idempotency, --check drift detection, --dry-run zero writes, and CLI interface', () => {
  it('--dry-run performs zero filesystem writes (including --report)', () => {
    const tmp = makeTempDir();
    try {
      writeFiles(tmp, {
        '.github/copilot-instructions.md': '# Instructions\n',
        '.github/agents/helper.agent.md': `---
name: Helper
description: Helpful agent.
tools: [read]
---

Help the user.
`,
      });
      const before = snapshotDir(tmp);

      const res = runCli([
        '--source',
        tmp,
        '--dry-run',
        '--report',
        path.join(tmp, 'sync-report.md'),
      ]);
      assert.equal(res.status, 0, res.stderr);
      assert.match(res.stdout, /Copilot Workspace Bridge Report \(DRY-RUN\)/);

      const after = snapshotDir(tmp);
      assert.deepEqual(after, before);
      assert.equal(fs.existsSync(path.join(tmp, '.agents')), false);
      assert.equal(fs.existsSync(path.join(tmp, 'sync-report.md')), false);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('--check fails before sync, passes after sync, detects drift, and never mutates .github/', () => {
    const tmp = makeTempDir();
    try {
      writeFiles(tmp, {
        '.github/copilot-instructions.md': '# Base rules\n',
        '.github/agents/dev.agent.md': `---
name: Developer
description: Writes code.
tools: [read, edit, execute]
---

Implement carefully.
`,
      });
      const githubBefore = snapshotDir(path.join(tmp, '.github'));

      // 1. Before sync: --check must fail non-zero and not write anything
      const preCheck = runCli(['--source', tmp, '--check']);
      assert.equal(preCheck.status, 1);
      assert.equal(fs.existsSync(path.join(tmp, '.agents')), false);

      // 2. Run sync with JSON report
      const reportFile = path.join(tmp, 'out-report.json');
      const sync1 = runCli(['--source', tmp, '--report', reportFile]);
      assert.equal(sync1.status, 0, sync1.stderr);
      assert.equal(fs.existsSync(reportFile), true);
      const parsedReport = JSON.parse(fs.readFileSync(reportFile, 'utf8'));
      assert.equal(parsedReport.counts.agents, 1);
      assert.equal(parsedReport.counts.rules, 1);

      // 3. After sync: --check passes with exit 0
      const postCheck = runCli(['--source', tmp, '--check']);
      assert.equal(postCheck.status, 0, postCheck.stdout + postCheck.stderr);

      // 4. Repeated sync is deterministic & idempotent (0 created, 0 updated)
      const { report: secondRun, inSync } = syncCopilotWorkspace({ source: tmp });
      assert.equal(inSync, true);
      assert.equal(secondRun.actions.created.length, 0);
      assert.equal(secondRun.actions.updated.length, 0);

      // 5. Introduce drift in .agents/ -> --check fails non-zero
      fs.appendFileSync(path.join(tmp, '.agents/rules/copilot-instructions.md'), '\nDrift!\n');
      const driftCheck = runCli(['--source', tmp, '--check']);
      assert.equal(driftCheck.status, 1);
      assert.match(driftCheck.stdout, /OUT OF SYNC/);

      // 6. .github/ remained byte-for-byte untouched across every operation
      const githubAfter = snapshotDir(path.join(tmp, '.github'));
      assert.deepEqual(githubAfter, githubBefore);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('works when invoked from a separate target repository cwd with --source .', () => {
    const tmp = makeTempDir();
    try {
      writeFiles(tmp, {
        '.github/copilot-instructions.md': '# Target Repo Rules\n',
        '.github/agents/reviewer.agent.md': `---
name: Reviewer
description: Reviews code.
tools: [read, search]
---

Review changes carefully.
`,
      });

      const dryRes = spawnSync(process.execPath, [CLI_PATH, '--source', '.', '--dry-run'], {
        cwd: tmp,
        encoding: 'utf8',
      });
      assert.equal(dryRes.status, 0, dryRes.stderr);
      assert.match(dryRes.stdout, /Copilot Workspace Bridge Report \(DRY-RUN\)/);
      assert.equal(fs.existsSync(path.join(tmp, '.agents')), false);

      const syncRes = spawnSync(process.execPath, [CLI_PATH, '--source', '.'], {
        cwd: tmp,
        encoding: 'utf8',
      });
      assert.equal(syncRes.status, 0, syncRes.stderr);
      assert.equal(fs.existsSync(path.join(tmp, '.agents/agents/reviewer.md')), true);

      const checkRes = spawnSync(process.execPath, [CLI_PATH, '--source', '.', '--check'], {
        cwd: tmp,
        encoding: 'utf8',
      });
      assert.equal(checkRes.status, 0, checkRes.stdout + checkRes.stderr);

      // Positional target-dir argument also works identically to --source
      const posCheck = spawnSync(process.execPath, [CLI_PATH, tmp, '--check'], {
        encoding: 'utf8',
      });
      assert.equal(posCheck.status, 0, posCheck.stdout + posCheck.stderr);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('declares zero-dependency CLI bin entries in package.json pointing to scripts/sync-copilot.mjs', () => {
    const pkgPath = path.resolve(__dirname, '..', 'package.json');
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    assert.equal(pkg.type, 'module');
    assert.equal(pkg.dependencies, undefined);
    assert.equal(pkg.bin['copilot-workspace-bridge'], './scripts/sync-copilot.mjs');
    assert.equal(pkg.bin['copilot-to-antigravity'], './scripts/sync-copilot.mjs');
  });
});
