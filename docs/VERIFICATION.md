# Local verification · Courier dispatch

## Latest local verification

The application code at `a7e91e95325f` passed 17 tests with synthetic data and PGlite. The following commands ran from this checkout using installed dependencies. No remote CI or staging system was used.

| Command | Exit | Finished UTC |
|---|---:|---|
| `npm.cmd run build` | 0 | 2026-12-20T09:22:51.976Z |
| `npm.cmd test` | 0 | 2026-12-20T09:23:22.518Z |
| `npm.cmd run smoke` | 0 | 2026-12-20T09:23:48.425Z |

## Earlier run and screenshot provenance

The following results are retained from the previous local run. The browser workflow was not repeated for this documentation update.

Windows with Node.js v26.15.1, existing dependencies, installed Chrome and synthetic fixtures. The tests use embedded PGlite. These runs do not verify standalone PostgreSQL or deployment. Times are UTC completion times. Selected result lines follow each command.

## npm.cmd run build

Exit 0 · 2026-12-20T09:16:01.818Z

    Done in 58ms

## npm.cmd test

Exit 0 · 2026-12-20T09:16:10.959Z

    ✔ exclusive assignment and pickup guard (3.985ms)
    ✔ cancellation wins pending approval and GPS cannot regress (0.3065ms)
    ✔ reassignment releases original driver and rejects stale route (0.4429ms)
    ✔ workers require IPC and relay routes are private (78.0533ms)
    ✔ external database settings cannot start a demo (0.6958ms)
    ✔ service connection scopes reject shared databases (2.359ms)
    ✔ command limits reset and isolate principals (0.1584ms)
    ✔ courier-dispatch contract maps public commands to actual handlers (2.5076ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (1533.6846ms)
    ✔ malformed event and changed rows roll back together (1095.4208ms)
    ✔ stable key survives changed business state but not a different payload or caller (1604.0687ms)
    ✔ each protected retry authenticates again including revocation (2.6167ms)
    ✔ absent users, unknown routes, mismatched workspaces and fake relay sources fail closed (0.2709ms)
    ✔ token expiry, audience, revocation and private child environment (2.5017ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (1527.6656ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (1561.5602ms)
    ✔ React dashboard courier-dispatch (72.4445ms)
    ℹ tests 17
    ℹ suites 0
    ℹ pass 17
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 8544.2729

## npm.cmd run smoke

Exit 0 · 2026-12-20T09:16:24.649Z

    PASS Delivery dispatch route

## npm.cmd run test:browser

Exit 0 · 2026-12-20T09:16:42.695Z

    UI locate Saved
    UI place Saved
    UI accept Saved
    UI ready Saved
    UI take Saved
    UI pickup Saved
    UI route Saved
    PASS browser Delivery dispatch desktop + mobile

## Captured screenshots

- dashboard.png · 52328 bytes · SHA-256 b4af51b8e04c51313d46aadfaa9441440be88cb8df85aa4e19dfbd7f70d63927
- mobile.png · 38208 bytes · SHA-256 78e635725ad5557033ea915938827a6c790636c49b5a6cdc4bf9f21c44131ea1

The browser workflow checked saved state after reloading and horizontal overflow at 1440 × 1120 and 412 × 915. It covers selected actions in desktop Chrome with two viewport sizes.

An earlier browser run exited 1 at 2026-12-20T09:14:42.844Z after Windows returned UNKNOWN opening dashboard.png for writing. The browser harness now retries transient open errors up to four times and checks saved bytes. All four commands above were repeated after this change.
