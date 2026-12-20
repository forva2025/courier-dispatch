# Delivery dispatch

[![Local tests · 17 passed](docs/tests.svg)](docs/VERIFICATION.md) [![Demo · synthetic](docs/mode.svg)](docs/workflow.md) [![Release · prototype](docs/stage.svg)](#release-limitations)

Track restaurant orders, select a nearby courier and follow the handoff. Submit a meal order, accept it in the kitchen and locate nearby available couriers. Claiming a trip requires fresh coordinates. A meal must be ready before pickup. Replay a sequence of local grid points or reassign before pickup.

## Features

- Place a meal order and follow acceptance and preparation.
- Record driver positions and assign a courier before pickup.
- Inspect retained route samples and finish delivery on a synthetic grid.

**[Open the local application](http://127.0.0.1:4170/)** after starting the gateway. A public demo has not been deployed. The local link works only on a machine running this checkout.

## Synthetic demo

One picked-up meal and the route of its assigned courier.

[![Delivery dispatch desktop · One picked-up meal and the route of its assigned courier.](docs/screenshots/dashboard.png)](docs/screenshots/dashboard.png)

<details>
<summary>Mobile layout at 412 × 915</summary>

![Delivery dispatch in a narrow Chrome viewport](docs/screenshots/mobile.png)

</details>

[Mobile preview](docs/screenshots/mobile.png) · [Workflow details](docs/workflow.md) · [OpenAPI 3.1](docs/openapi.json) · [Operations](docs/OPERATIONS.md) · [Verification evidence](docs/VERIFICATION.md)

The badges summarize a local run and are updated manually. There is no CI result implied. These screenshots are captures from the running React app with synthetic data. The desktop viewport is 1440 × 1120 and the mobile viewport is 412 × 915. Both were captured after a browser reload.

## Run locally

This repository is self-contained. Use Node.js 26 and npm 11. The workspace was tested on Windows with Node 26.15.1. The default backend runs embedded PostgreSQL using PGlite. No PostgreSQL daemon, Docker, API key or external service is needed for the local example.

For a fresh clone, first restore the lockfile using `npm ci --registry=https://registry.npmjs.org`. Skip restoration when the locked dependencies are already present. From the repository root run

```sh
npm run build
npm start
```

Wait for **Ready** and visit [127.0.0.1:4170](http://127.0.0.1:4170/). Stop with Ctrl+C. Use npm.cmd instead of npm if PowerShell blocks script wrappers. Rebuild after changing JSX. Set PORT to choose another loopback port and use that port in your URL. For an empty scratch session on Windows, set `$env:LAB_EPHEMERAL='yes'` before starting. Unset the variable to resume persistent storage. Keep demo mode local and use synthetic data only.

## Reproduce the screenshots

Start with empty scratch storage and the default sample values. The All tab shows the workflow dashboard. The named tabs reduce the visible actions to a service. Scroll to the action cards, submit the steps below in order and wait for each related record to appear.

1. **Update driver position** in `dispatch` with `{"driver":"1","x":"1","y":"2","sequence":"1"}`
2. **Order meal** in `orders` with `{"restaurant":"Cafe","meal":"Soup"}`
3. **Accept order** in `kitchen` with `{"id":"1"}`
4. **Meal ready** in `kitchen` with `{"id":"1"}`
5. **Claim delivery** in `dispatch` with `{"id":"1","driver":"1"}`
6. **Pick up meal** in `dispatch` with `{"id":"1"}`

**Expected outcome** — A picked-up order, one busy courier and a route sample on the synthetic grid. With existing records, use the IDs and current versions displayed in the tables. The [workflow guide](docs/workflow.md) describes alternate outcomes and edge cases.

## Architecture

This edition packages the original `07-dispatch` project under [app](app). The route view now shows a grid with driver traces and a prompt when no route samples exist. Kitchen and dispatch operations require an admin. The shared project selector has been replaced by a direct React import. The worker runtime, test utilities and storage code live in [core](core). No sibling checkout or parent workspace is required.

```text
React UI → Node HTTP gateway → private child IPC → three Node workers
orders → courier_dispatch_<workspace>_orders
kitchen → courier_dispatch_<workspace>_kitchen
dispatch → courier_dispatch_<workspace>_dispatch
```

The gateway serves the React bundle, validates requests and projects the role-specific action catalog. Each worker imports its own domain code and opens one database. No worker listens on a TCP port. Commands run under a service lock in a transaction. Changes, audit records, deduplication receipts and outgoing events commit together. The parent forwards messages through allowlisted channels. The React client polls for updates and can retry an uncertain write with the same idempotency key.

| Worker | Owned collections | Outgoing operations |
|---|---|---|
| `orders` | orders | kitchen.newOrder, kitchen.decision |
| `kitchen` | jobs | orders.approve, dispatch.offer, dispatch.ready |
| `dispatch` | drivers, trips, changes, tracks | orders.status |

- [Dashboard](app/View.jsx) and [task panel](app/Focus.jsx) contain project-specific controls. [React shell](core/ui.jsx) handles sign-in, validation feedback, service selection, retries and record filtering.
- [Application definition](app/app.js) declares the commands. [Policy](app/policy.js) implements ownership and response filtering. [Gateway](core/start.js) and [worker](core/worker.js) form the runtime.
- [SQL migration](core/migrations/001.sql), [domain tables](core/records.js) and [persistence adapter](core/db.js) implement durable records and message handling. Domain rows retain JSONB payloads and selected typed columns and constraints.

### Storage and delivery

Each worker has a separate store. The default PGlite data directory is `.data/` under the repository root. Ephemeral mode uses memory and loses changes at shutdown. Run a single gateway per data directory. The migration creates the inbox, outbox, service lock, audit and version tables. The record adapter builds a `domain_<collection>` table for each collection above, with ordered JSONB rows and selected generated columns. Version 2 binds a database to its project, workspace and service. Do not run the SQL file alone.

A worker processes writes sequentially. The gateway checks each sender for one queued message every 150 ms. A later projection may lag the command response. The three workers share the gateway lifecycle and cannot be deployed as separate network replicas. See [staging instructions](deploy/STAGING.md).

## API reference

Use GET /api for the combined dashboard, GET /v1/{service} for one projection or POST the documented command fields as JSON. The following request is for the local synthetic instance. It persists a write. For an uncertain write, repeat the same command and key with the same identity, workspace, role and input while access still applies. A changed payload can return HTTP 409. A role change can also invalidate a prior receipt. Check the stored state before issuing a new key.

```powershell
$body = '{"driver":"1","x":"1","y":"2","sequence":"1"}'
Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:4170/v1/dispatch/locate' -ContentType 'application/json' -Headers @{'Idempotency-Key'='sample-001'} -Body $body
```

| Action | POST route | Minimum role | Input fields |
|---|---|---|---|
| Update driver position | `/v1/dispatch/locate` | admin | driver, x, y, sequence |
| Order meal | `/v1/orders/place` | operator | restaurant, meal |
| Accept order | `/v1/kitchen/accept` | admin | id |
| Meal ready | `/v1/kitchen/ready` | admin | id |
| Claim delivery | `/v1/dispatch/take` | admin | id, driver |
| Pick up meal | `/v1/dispatch/pickup` | admin | id |
| Complete trip | `/v1/dispatch/deliver` | admin | id |
| Cancel pending order | `/v1/orders/cancel` | operator | id |
| Reassign before pickup | `/v1/dispatch/reassign` | admin | id, driver, reason |
| Record route samples | `/v1/dispatch/route` | admin | driver, sequence, points |

Use string values for all fields. Select one value from each enum. The [contract](docs/openapi.json) gives accepted options. Additional ownership and state checks apply. A successful write can precede related records in other services. Inspect [operations](docs/OPERATIONS.md) for status codes and recovery.

## Access and configuration

An unconfigured local run gives a demo administrator access to fixtures. Protected mode requires a private LAB_WORKSPACE plus LAB_IDENTITIES. Use LAB_AUTH=required and the [configuration example](deploy/runtime.example) as a starting point. Never put live credentials in this repository.

- **Viewer** can read permitted projections and cannot issue commands.
- **Operator** can execute the business actions listed above subject to ownership.
- **Admin** can inspect the workspace, access metrics and perform privileged actions. Domain checks such as separate reviewers still apply.

Only the creator or admin cancels pending orders. Kitchen and dispatch commands and records require an administrator. Only admins can override an assignment. Driver identifiers are simulation inputs.

Protected requests use Authorization with a bearer token. The server checks a configured digest, workspace, activation, expiry and revocation. Replace or revoke the entry and restart for rotation. The local tab keeps access only in memory. Each deployment serves a single workspace. Separate organizations need separate databases and deployment boundaries.

### External PostgreSQL

Use separate runtime and migrator identities. Only the local PGlite path was exercised here. The following keys are required in their respective processes. Do not set both groups together.

| Database suffix | Migration connection | Restricted runtime connection |
|---|---|---|
| orders | `LAB_MIGRATE_ORDERS` | `LAB_PG_ORDERS` |
| kitchen | `LAB_MIGRATE_KITCHEN` | `LAB_PG_KITCHEN` |
| dispatch | `LAB_MIGRATE_DISPATCH` | `LAB_PG_DISPATCH` |

Follow the [migration and rollback procedure](docs/OPERATIONS.md). With only migration settings and LAB_WORKSPACE run `npm run migrate`. Then start the app with only restricted runtime credentials, matching workspace, LAB_ORIGIN, bearer identities and NODE_ENV=production. Verify ownership and grants before staging. The [Linux service template](deploy/courier-dispatch.service) has not been deployed. Use an HTTPS reverse proxy on the same host. Do not publicly expose demo mode.

## Tests and operation

Run from the root with local demo defaults and unused test ports. The [local record](docs/VERIFICATION.md) distinguishes the latest build, unit and smoke checks from earlier browser evidence. The protected and browser commands below are optional additional checks.

```sh
npm run build
npm test
npm run test:protected
npm run smoke
npm run test:browser
node core/contracts.js
```

- The test suite exercises domain invariants, React rendering, private routes, token rules, migration behavior and transaction rollback.
- Protected HTTP testing uses temporary principals and races eight identical writes against `orders/place`. It checks the expected count in `orders`, rejects a changed retry and exercises a different actor.
- Smoke testing starts all workers, calls the HTTP API and checks a project-specific final state. Browser testing clicks real forms, checks stored state and regenerates the previews. It needs an existing Chrome installation. Set CHROME_PATH when Chrome is outside the default Windows location. These two tests share port 15170, so run them sequentially. The protected scenario uses 16170.
- Monitor /live, /ready and admin-only /metrics. When a message is quarantined, investigate the receiver before replay. Back up the three databases together. Never use database files from a running embedded instance as a backup.

## Release limitations

The grid has no road network, GPS or PostGIS. Courier authentication, driver-specific authorization, reliable live tracking and realistic menu management are outstanding.

The current implementation reads complete collections and serializes service writes. Production PostgreSQL, privilege separation on a real server, TLS, disaster recovery, accessibility, multi-user workloads and crash recovery still require staging evidence. No remote service or public demo is configured.
