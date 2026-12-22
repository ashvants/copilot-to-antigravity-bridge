import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const sourceRoot = resolve(fileURLToPath(new URL("../../", import.meta.url)));

// Keep this manifest limited to production code and the assets/docs used by
// the server, launcher, browser UI, and their runtime import graph.
const files = [
  "admin-auth.mjs",
  "admin-password.mjs",
  "agent-command-server.mjs",
  "bridge-config.mjs",
  "bridge-setup.mjs",
  "command-center-state.mjs",
  "comms-admin.mjs",
  "custom-agent-import.mjs",
  "handoff-accountability.mjs",
  "host-jobs.mjs",
  "loop-engineering-diagram.mjs",
  "loop-engineering-flow.mjs",
  "loop-engineering.mjs",
  "loops-domain.mjs",
  "loops-executor.mjs",
  "loops-implementation.mjs",
  "loops-review.mjs",
  "loops-runner.mjs",
  "loops-run-state.mjs",
  "loops-trace.mjs",
  "neo4j-admin.mjs",
  "network-access.mjs",
  "ollama-admin.mjs",
  "postgres-admin.mjs",
  "rabbitmq-task-queue.mjs",
  "rabbitmq-transport.mjs",
  "redis-admin.mjs",
  "refresh-countdown.mjs",
  "semantic-cache-bridge.mjs",
  "semantic-cache-settings.mjs",
  "server-tls.mjs",
  "telegram-decision.mjs",
  "telegram-local-relay.mjs",
  "tls-material.mjs",
  "tls-setup.mjs",
  "vault-bootstrap.mjs",
  "vault-operator-input.mjs",
  "vault-runtime.mjs",
  "vault-test-profile-input.mjs",
  "vault-test-profile.mjs",
  "agent-command-center.html",
  "administration.html",
  "loops.html",
  "loops-navigation.js",
  "tls-setup.html",
  "loop-engineering.html",
  "loop-engineering.css",
  "package.json",
  "package-lock.json",
  "README.md",
  "RELEASE_NOTES.md",
  "start.sh",
  "start.cmd",
  "docs/loop-engineering.md",
  "docs/ollama-administration.md",
  "docs/running-loops.md",
  "docs/tls-setup.md",
  "docs/vault-runtime.md",
  "maps/develop-code-loop-flow1-amended.drawio",
];

const agentDirectory = ".github/agents";
const instructionDirectory = ".github/instructions";

function copyFile(targetRoot, relativePath) {
  const sourcePath = join(sourceRoot, ...relativePath.split("/"));
  if (!existsSync(sourcePath) || !statSync(sourcePath).isFile()) {
    throw new Error(`Required release file is missing: ${relativePath}`);
  }
  const targetPath = join(targetRoot, ...relativePath.split("/"));
  mkdirSync(dirname(targetPath), { recursive: true });
  copyFileSync(sourcePath, targetPath);
}

function copyFilteredDirectory(relativePath, predicate, targetRoot) {
  const directory = join(sourceRoot, ...relativePath.split("/"));
  if (!existsSync(directory) || !statSync(directory).isDirectory()) {
    throw new Error(`Required release directory is missing: ${relativePath}`);
  }
  for (const name of readdirSync(directory).sort()) {
    if (!predicate(name)) continue;
    copyFile(targetRoot, `${relativePath}/${name}`);
  }
}

const destinationArg = process.argv[2];
if (!destinationArg || process.argv.length !== 3) {
  throw new Error("Usage: node .github/scripts/package-release.mjs <new-output-directory>");
}

const destination = resolve(process.cwd(), destinationArg);
const sourceRelativeToDestination = relative(destination, sourceRoot);
if (sourceRelativeToDestination === "" ||
    (sourceRelativeToDestination !== ".." &&
      !sourceRelativeToDestination.startsWith(`..${sep}`) &&
      !isAbsolute(sourceRelativeToDestination))) {
  throw new Error("Release output must not contain or replace the source directory");
}
if (existsSync(destination)) throw new Error(`Release output directory already exists: ${destination}`);
mkdirSync(destination, { recursive: true });

try {
  for (const file of files) copyFile(destination, file);
  copyFilteredDirectory(agentDirectory, name => name.endsWith(".agent.md"), destination);
  copyFilteredDirectory(
    instructionDirectory,
    name => name.endsWith(".instructions.md") && name !== "company-profile.instructions.md",
    destination,
  );
} catch (error) {
  // Avoid leaving a partial release tree that could be mistaken for a package.
  rmSync(destination, { recursive: true, force: true });
  throw error;
}
