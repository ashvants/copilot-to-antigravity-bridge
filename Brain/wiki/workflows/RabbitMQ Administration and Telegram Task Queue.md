---
title: "RabbitMQ Administration and Telegram Task Queue"
type: workflow
source_paths:
  - "administration.html"
  - "comms-admin.mjs"
  - "agent-command-server.mjs"
  - "rabbitmq-transport.mjs"
  - "rabbitmq-task-queue.mjs"
  - "telegram-decision.mjs"
  - "telegram-local-relay.mjs"
  - "comms-admin.test.mjs"
  - "comms-admin.playwright.mjs"
  - "rabbitmq-transport.test.mjs"
  - "rabbitmq-task-queue.test.mjs"
  - "package.json"
  - "package-lock.json"
  - "agent-events.json"
  - ".github/instructions/branch-release-policy.instructions.md"
related:
  - "[[Workflows]]"
  - "[[Telegram Decision Workflow]]"
  - "[[Comms Scheduling - 2026-11-06]]"
  - "[[Branch and Release Policy Decision - 2026-10-19]]"
status: "implementation behavior reconciled from returned report; local-only; owner fulfillment and live validation blocked"
created: 2026-11-08
updated: 2026-11-08
---

# RabbitMQ Administration and Telegram Task Queue

## Current reconciled implementation - 2026-11-08

Use the [Telegram decision + RabbitMQ user runbook](../../../docs/telegram-rabbitmq-runbook.md) for operator steps. This reconciliation reflects the Developer's returned implementation report, not independent source inspection or operational acceptance.

- Dependency report: `npm install --ignore-scripts` in the correct workspace; `npm ls amqplib --depth=0` returned `0.10.9`; import succeeded; lockfile v3 resolved `0.10.9` with integrity. `package.json` was unchanged; `package-lock.json` gained direct `amqplib` plus four transitive entries. Documentation Analyst did not rerun these checks.
- Host default is empty; AMQP port `5672` remains the default. GET and save are broker-free. At application startup, the worker starts only when saved configuration is enabled and has valid nonempty host plus explicit accepted username/password. Otherwise it remains stopped and makes no broker connection.
- The explicit Admin POST test runs only after settings are saved. It uses AMQP to create a temporary queue, publish, consume, acknowledge, and delete. Management HTTP is not the test path.
- Start command, when separately authorized: foreground `npm run command-center`; package `PORT` defaults to `4173`. No OS service was created. No actual start, restart, live connection, or message send occurred.
- Read-only status is `GET /api/admin/comms/rabbitmq/task-queue/status` (`agent-command-server.mjs:1081-1084`), gated by trusted-local/Admin auth. Administration UI `administration.html:85` shows consumer state, pending items, terminal failures, and `Agent invocation: never attempted`; status does not establish owner pickup.
- `RABBITMQ_CONFIG_KEY` must be 64 hex characters and provisioned by a secure operator mechanism outside the repository. No key value belongs in documentation or chat.
- Native owner fulfillment remains **BLOCKED**. `host-jobs.mjs:13-16,70-110` passively observes the Copilot journal; `agent-command-server.mjs:78-82,1247-1255` sets up/polls that observer. ACP route `agent-command-server.mjs:874-884` is trusted-local and Admin-auth gated at `699-710`; this does not authenticate a canonical agent. `loops-implementation.mjs:737-744,783-791,922-925` requires separate confirmation, permissions, and review. Owner handoff endpoints require localhost plus Admin session, not owner identity. Durable queue marks the local inbox available; it never invokes/wakes an owner. No native persistent registered owner-pickup API was found.
- A legacy test initially attempted reserved fixture host `fixture.invalid`; the Developer corrected the fixture to use a fake connector. The report states no intentional real broker/service tests. Reported focused RabbitMQ/communications checks passed `41/41` after correction; this is not full application acceptance.
- Keep the host awake and the foreground app running, or use an already authorized supervisor. No supervisor was installed or validated. No live broker, credentialed integration, Telegram send, owner pickup, or autonomous fulfillment is evidenced.

Implementation report attribution and evidence limits are recorded in [[Telegram RabbitMQ Runbook - 2026-11-08]]. No develop/feature tested SHA, feature PR, release candidate, full smoke, dual release sign-offs, merge, tag, release URL, or publication is claimed.

## Earlier source-reviewed implementation snapshot - historical; superseded by the reconciled section above

Everything below this heading preserves earlier notes. Conflicting defaults, dependency state, startup semantics, and operational instructions below are historical and must not be used in place of the reconciled runbook. The earlier evidence and test notes remain dated history, not current runtime certification.

## Earlier task record and implementation snapshot - historical pending reconciliation

- **requestId:** `3d4b8ff6-fb79-4b13-8510-7ee91e2d0b72`; current documentation follow-up **taskId:** `rabbitmq-docs-credential-guard`; original runbook taskId: `rabbitmq-docs`.
- **Owner:** Documentation Analyst; **coordinator:** Lead Developer. Documentation-only update; no application files changed by this task.
- This runbook describes the supplied, dirty working-tree implementation, not a released or accepted product. At review, repository `HEAD` was `7cb23c35514ff4ce765e6ab86ec6d9954e32505f` on `feature/3-agent-promotion-fleet-expansion`; that is repository context only, **not** a RabbitMQ feature/tested SHA. No RabbitMQ implementation commit, release, deployment, or approval is recorded.
- Earlier Test Specialist handoff `rabbitmq-final-testing` returned **BLOCKED** (command-center event `5605bca0-9969-435c-8605-b4bf9dd996dd`, 2026-11-08) and recorded 19 RabbitMQ transport/queue tests, 14 communications-admin tests, and an isolated Admin Playwright run. The later credential-guard retest is the latest focused transport/queue result among those runs. Both are historical focused evidence, superseded only for the latest isolated test status by [Loopback-only test result and operator gates](#loopback-only-test-result-and-operator-gates-2026-11-08). Neither establishes real broker/client integration or full command-center/fleet/loop smoke. No registered owner consumer or owner fulfillment exists. Overall project remains **BLOCKED** on these integration, full-smoke, and owner gaps.
- `CFG-REPORT-01` is the known `Send-LoopReport.ps1` identity/recipient limitation (`lead-developer` is not accepted); it has already been routed to the Platform Manager. No helper/configuration or governance fix is authorized or made here.

## Safe setup and protocol boundary

1. The Administration browser field is **host only**, with default `10.10.0.129`; enter no scheme, port, path, or credentials in that field. AMQP port is separate. `5672` is a common default shown by the UI, **not a confirmed port for this broker**. Host, port, vhost, username, and password are operator-supplied locally only after the feature/client is ready and the operator is authorized to configure it.
2. `http://10.10.0.129:15672/` is the RabbitMQ **management HTTP** interface, not AMQP. It is not the Admin connection target. Never enter RabbitMQ/AMQP credentials there, and never send AMQP credentials or HTTP Basic credentials to that URL. This runbook does not direct an operator to use that URL.
3. The application uses `amqp:` or (when TLS is selected) `amqps:`. TLS verifies the peer certificate/CA strictly (`rejectUnauthorized: true`); there is no insecure bypass or custom-CA configuration documented or supported here.
4. Passwords are write-only in the Admin UI; blank preserves the saved password, and the explicit clear control removes username and password together. At-rest password encryption uses AES-256-GCM and requires `RABBITMQ_CONFIG_KEY` containing an operator-managed 64-hex-character key. Key provisioning, access control, backup, and continuity are operator prerequisites. Do not put key values, broker credentials, or personal data in this page, chat, source control, or command output.
5. Loading, getting, or saving settings does not connect to RabbitMQ or start queue processing. The connectivity action is an explicit, Admin-authenticated click against **saved** settings. It accepts no connection options and does not change settings or send Telegram messages.
6. The test gate requires enabled saved settings plus explicit non-empty username/password. The implemented `rabbitMqCredentialsConfigured()` guard rejects blank usernames and `guest`, `default`, and `anonymous` usernames after trimming and case-folding, before client import or connection. The independent dirty-byte retest covers both configuration-test and queue-processing paths; see [[#Credential guard retest]]. This resolves the prior credential-policy gap for the tested source bytes. It does not establish exact-commit, overall implementation, broker, or release acceptance.
7. **Historical at the time of the earlier review:** `amqplib@^0.10.8` was declared but reported absent from the then-reviewed `node_modules`; no install was run in that earlier task. The supplied result for the current request says `amqplib` 0.10.9 was installed using `npm install --ignore-scripts` in the correct workspace. This Documentation Analyst did not verify workspace contents or lockfile state. Do not treat either earlier package state or the supplied install report as proof of real broker connectivity.

## Explicit connectivity test: what it proves

The operator must first save settings through the authenticated Administration UI, then deliberately click **Test RabbitMQ connection**. The test uses AMQP, not the management HTTP API. It reports separate stages for connection, temporary queue creation, publish, consume, and cleanup. A connected result alone is not a successful full test.

The full test creates a broker-named temporary exclusive/auto-delete queue, publishes a short non-persistent probe with a publisher confirm, consumes and acknowledges that probe, then cancels/deletes the temporary queue and closes the channel/connection. It requires broker permissions for that generated queue. It does not publish to either production task queue, send Telegram, mutate settings, or prove task fulfillment. A successful result requires publish, consume, and cleanup to complete. **No real connection or click test was performed for this runbook.**

## Broker topology and minimum permissions

Use a dedicated RabbitMQ virtual host for Stoiq and one Stoiq instance per such vhost: queue names are fixed and shared instances on the same vhost would collide.

| Resource | Required AMQP rights | Purpose |
| --- | --- | --- |
| `stoiq.telegram-decisions.v1` | `configure`, `write`, `read` | Declare durable task queue (with dead-letter arguments), publish persistent references, consume/ack tasks. |
| `stoiq.telegram-decisions.failures.v1` | `configure`, `write` | Declare durable failure queue and publish terminal failure visibility. Grant `read` separately only to an authorized operator/tool that must inspect it. |
| Server-generated exclusive temporary test queue | `configure`, `write`, `read` | Create, publish/confirm, consume/ack, and delete the isolated connectivity probe queue on the same vhost. Scope permissions to generated queue names as broker policy allows; do not grant broad administrator rights just for testing. |

Queue declarations use durable, non-exclusive, non-auto-delete fixed queues; the task queue is configured to dead-letter to the fixed failures queue through the default exchange. Existing queues with conflicting declaration arguments may prevent setup. Broker permission administration/control-plane access is separate from application AMQP credentials and is not performed by this runbook.

## Task-bound queue semantics and operator boundary

- Fixed queue names: `stoiq.telegram-decisions.v1` and `stoiq.telegram-decisions.failures.v1`.
- Rabbit messages are persistent, bounded, task-bound **local-ledger references**, not commands or routes. The durable local decision ledger/outbox remains authoritative; it binds request/task/owner, source revision, scope, receipt, and expiry/currentness data. No broker message grants approval, changes a decision, starts a loop, or authorizes agent dispatch.
- Publishers wait for confirms. The consumer acknowledges only after the corresponding durable local record/outcome is committed. Duplicate references are idempotently checked against the local binding and ledger. Local stale-revision, expiry/currentness, explicit human-confirmation, and no-action defaults remain in force.
- Retries are bounded by the local ledger: after three failed attempts a reference is marked failed and a minimal `needs-local-review` item is published to the failures queue; the original is then acknowledged. Queue status and local failure records remain the recovery source. Do not blindly replay a poison item or infer approval from broker delivery.
- **Earlier source-reviewed behavior (historical; not final startup guidance):** queue consumption was described as a bounded explicit-trigger worker, including an authenticated Admin route. The current required target is future queue supervision at application start only when explicitly valid saved configuration exists. Exact routes, configuration validation, and start behavior await implementation-owner reconciliation; do not use this historical description as an operational instruction.
- Existing local owner pickup/ledger and explicit consume/ack APIs are behind trusted-local/Admin controls. There is **no registered owner-agent consumer or actual owner fulfillment**; an available local inbox is not owner pickup, acknowledgment, or completed work. No daemon/agent registration is claimed.
- If RabbitMQ is unavailable or the client is missing, queued local outbox records remain. Reconciliation is an explicit operator action. An ambiguous Telegram send must not be blindly resent; inspect/reconcile the local ledger before any separately authorized action.
- The separate local-PC Telegram relay is opt-in via `TELEGRAM_LOCAL_RELAY=1` and requires a foreground process with the PC awake and network available. This task did not start, change, or test it. This runbook does not call Telegram, Outlook, `getUpdates`, webhooks, or live flows.

## Troubleshooting and safe recovery

- **Missing client:** stop before live testing. Application startup without RabbitMQ configuration may still work; client operations are blocked until the dependency is installed with separate user approval. Do not run the proposed install command or regenerate a lockfile without that approval.
- **Connection blocked/failed:** verify the operator-supplied host-only value, AMQP port, vhost, network route, and saved explicit credentials with the broker operator. Do not substitute port 15672 or put credentials into its HTTP interface. For AMQPS, verify broker hostname and trusted certificate chain; there is no insecure mode or custom CA fallback.
- **Connected, temporary queue/publish/consume/cleanup failed:** treat this as an incomplete test, not successful connectivity. Ask the broker operator to verify the narrow generated-queue permissions and cleanup rights on the selected vhost. Do not broaden to administrator access as a shortcut.
- **Encrypted settings cannot be read or saved:** verify the correct `RABBITMQ_CONFIG_KEY` is present and preserved. A wrong or missing key can make encrypted settings unreadable; do not replace the key or clear credentials as a first response. Back up the encrypted settings file before any repair, and use only the authorized Admin mechanism to repair/clear settings.
- **Offline/pending outbox:** keep the local ledger authoritative; restore the approved broker/client configuration, inspect local queue status with `GET /api/admin/comms/rabbitmq/task-queue/status` through its authenticated trusted-local read path, then reconcile only as an explicit operator action. Never manually resend an ambiguous Telegram message.
- **Poison/failure item:** inspect the local failure/status records and authorized failure-queue visibility; preserve the item for local review. Do not auto-requeue, alter decision status, or turn a queue record into approval/agent work.
- **PC relay unavailable:** verify local foreground process, PC power, and network only after separate authorization. It is not a service automatically started by RabbitMQ or by settings save.

## Evidence, branch/release trace, and open gates

### Credential guard retest

- **Attributed result:** Test Specialist `rabbitmq-credential-guard-retest` (2026-11-08), as supplied by the coordinator: `node --test rabbitmq-transport.test.mjs rabbitmq-task-queue.test.mjs`; result: **20 passed, 0 failed**. Supplemental no-client fixture reports blank, guest, default, and anonymous usernames (including case/whitespace variants) blocked in both config-test and queue-processing paths with zero connections; safe identities pass; errors expose no secret; lazy-client tests pass. Tester reported before/after hashes stable; individual digests were not supplied here.
- This is a bounded technical test PASS on dirty, uncommitted source/test bytes, not committed-SHA, overall implementation, or release acceptance. The Tester wording **"BLOCKED — exact-commit acceptance"** describes the absent immutable-commit gate, not a code-test failure; no commit was authorized.
- The local `agent-events.json` contains the retest assignment but no returned Test Specialist result event. The details above are the coordinator-attributed result; do not treat the event log as independent result evidence.

Reviewed implementation sources: `administration.html`, `comms-admin.mjs`, `agent-command-server.mjs`, `rabbitmq-transport.mjs`, `rabbitmq-task-queue.mjs`, `telegram-decision.mjs`, and `telegram-local-relay.mjs`. Test/dependency evidence: `comms-admin.test.mjs`, `comms-admin.playwright.mjs`, `rabbitmq-transport.test.mjs`, `rabbitmq-task-queue.test.mjs`, `package.json`, and unchanged `package-lock.json`. Coordination/test evidence is in `agent-events.json` (including the blocked Test Specialist handoff noted above). Branch/release procedure is governed by `.github/instructions/branch-release-policy.instructions.md` and [[Branch and Release Policy Decision - 2026-10-19]].

No `develop` branch-point SHA, RabbitMQ feature-branch/tested SHA, feature PR into `develop`, release-candidate SHA, full smoke result, explicit Tester and Platform Manager release sign-offs, release PR to `master`, verified merge SHA, tag/target SHA, release URL, or release notes are evidenced here. Do not fabricate these gates or claim publication/approval. The working implementation remains dirty/uncommitted; documentation does not certify it.

**Open follow-up for Lead Developer/Platform Manager:** the `default`/`anonymous` credential-policy gap is resolved in the tested source bytes; it is not an open credential follow-up. `CFG-REPORT-01` remains routed to the Platform Manager; no helper/configuration change is authorized by this task. Overall project remains **BLOCKED** pending real client installation and broker integration, full smoke, and a registered owner consumer/fulfillment if in scope. A later authorized validation must also record required branch/release evidence. No installation, live setup/test, owner-consumer work, or governance change is performed by this page.


## Command-center closure record

- Documentation Analyst lifecycle result: `agent-events.json` event `791e22c0-2927-441b-ad17-ecc998d65e84`, 2026-11-08, same requestId/taskId, status `completed`. This closes the documentation task only; it is not implementation acceptance, test PASS, or release approval.
- Secretary FYI (no duplicate assignment): message event `6314d41a-4812-443d-b59d-75fbc8ed7bd7`, same requestId/taskId. It carries the blocked validation state and named follow-up gaps.
- The supported `Send-LoopReport.ps1` helper could not address `lead-developer` directly (`CFG-REPORT-01`, also recorded by the Test Specialist). The actual result is therefore returned as an explicitly attributed coordinator relay in the caller response; no direct Lead Developer message is claimed.

- Documentation Analyst lifecycle result for follow-up task `rabbitmq-docs-credential-guard`: `agent-events.json` event `5f848c5a-2148-43c8-bdcd-a0a8b1640072`, 2026-11-08, same requestId/taskId, status `completed`. Documentation scope only; no implementation, commit, configuration change, or release acceptance.
- Direct result message to Lead Developer could not be sent: `Send-LoopReport.ps1` rejects `lead-developer` in its recipient `ValidateSet` (`CFG-REPORT-01`). No direct message is claimed; the result is returned as an explicitly attributed coordinator relay. The helper issue is already routed to Platform Manager; no fix is authorized here.

## Loopback-only test result and operator gates: 2026-11-08

This dated update supersedes earlier pending-test status only for the isolated technical smoke recorded here. It does not supersede the live-client/broker, owner-consumer, exact-SHA, or release blockers.

- **Assignment:** parent requestId `3d4b8ff6-fb79-4b13-8510-7ee91e2d0b72`; parent taskId `telegram-local-relay-rabbitmq`; documentation child taskId `telegram-local-relay-rabbitmq-documentation`; owner `documentation-analyst`; assigning/return owner Lead Developer (`lead-developer`).
- **Attributed Test Specialist invocation:** `telegram-local-relay-rabbitmq-loopback-admin`. Command-center metadata for Test Specialist result events `a862ff39-910e-481e-92ca-984fa3a31b31` and `d2d8514c-5de2-4f41-bdaf-8bf623060163`; terminal lifecycle `e699bf0f-4ece-4c6c-aed1-2ee60be63410`. Test Specialist supplied: strict loopback-only temporary runtime/preload bound only to `127.0.0.1`, with address/PID evidence; `npm test`, `npm run test:playwright`, `npm run test:loops:independent` (**26/26**), and `node tests/full-smoke-test.mjs` all exited 0. The last is a script-specific matrix PASS, not full release-smoke acceptance.
- Focused fake-only Admin/queue/transport/Telegram command group: **63/63**. Read-only browser-driven Administration smoke in isolated fake setup passed; only sign-in/sign-out clicked; 18 same-origin requests; zero forbidden clicks and zero external browser requests. Strict harness denied seven potential outbound attempts before dispatch; no real outbound call occurred. No settings/save, `getMe`, Telegram test-send, Outlook, RabbitMQ connection test, real service, broker, user action or owner action was used.
- A preceding independent run exposed missing copied dependencies in `tests/loops-independent.acceptance.mjs`; Developer Agent 1 made the bounded required-copy fix, after which the isolated independent test passed. This does not certify wider release acceptance.
- **Client/broker gate remains blocked:** `amqplib@^0.10.8` is declared but unavailable (`MODULE_NOT_FOUND`). No package installation, `package-lock.json` regeneration, real AMQP client or broker traffic was used. Tests use fake transport only and do not prove broker connectivity. Client availability is separate from connectivity phases: connect; create generated temporary queue; publish with confirm; consume/ack; delete/cleanup; close channel/connection. Any future probe requires strict timeout/cleanup and a server-generated exclusive/auto-delete temporary queue; it must not use either fixed production queue (`stoiq.telegram-decisions.v1` or `stoiq.telegram-decisions.failures.v1`). No real probe was run.
- Port `15672` is RabbitMQ management HTTP only, not AMQP. Admin host-only value `10.10.0.129` is unconfirmed. `5672` is only a common AMQP default, also unconfirmed. The operator supplies host, port, vhost, username and password locally only after the feature/client is ready and separately authorized. Password remains write-only; stored password encryption is AES-256-GCM. `RABBITMQ_CONFIG_KEY` is operator-managed and must be exactly 64 hexadecimal characters. No key or credential value belongs in documentation.
- Queue processing is explicit-trigger/bounded, not always-on. No registered owner runtime/consumer exists; no owner-agent receipt or fulfillment is established. The future Telegram relay start requires separate authorization for `TELEGRAM_LOCAL_RELAY=1` at foreground server startup; it was not run.
- Current verdict: **isolated technical smoke PASS on dirty, sanitized temporary artifacts; overall feature PARTIAL / BLOCKED.** No exact commit acceptance or release sign-off. No verified feature PR into `develop`, release-candidate SHA, full release smoke, same-SHA Tester and Platform Manager sign-offs, release PR `develop` -> `master`, verified merge/tag, release URL, release notes, or publication is evidenced.
- Branch/release traceability under policy: source must be `develop`, and the independently tested feature PR targets `develop`. No actual `develop` source SHA, RabbitMQ/relay feature branch and tested SHA, or verified feature PR into `develop` is evidenced. The script-specific smoke PASS above is not a full release smoke tied to a candidate. No release-candidate SHA, full release-smoke result, same-SHA Tester and Platform Manager sign-offs, release PR `develop` -> `master`, verified merge SHA, new tag/target SHA, release URL or release notes is supplied.
- Documentation Analyst updated only the permitted documentation paths, did not rerun tests, install dependencies, access runtime/private configuration or act on a broker. The detailed attributed test return is also linked from [[Telegram Decision Workflow]] and [the implementation guide](../../../docs/telegram-decision-workflow.md#latest-isolated-test-result-2026-11-08); see [[Workflows]].
- The reporting helper's `ValidateSet` excludes `lead-developer`; it cannot send this result to the assigning coordinator. No helper message was sent or acknowledgment claimed. The actual result is returned for explicitly attributed relay. Next owner: Lead Developer for next engineering decision; Platform Manager for any reporting-helper governance change.

