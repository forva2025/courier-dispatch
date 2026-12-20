# Local verification · Courier dispatch

Windows, Node.js 26.15.1, npm 11.21.3, React 19.3.1, PGlite 0.6.3 and installed Google Chrome. Commands ran from this repository with synthetic local data. No managed or standalone PostgreSQL server was used. These are captured summaries of successful runs, with trace IDs and incidental output omitted.

The route view was retested with recorded samples.

## npm.cmd run build

Exit 0 · 2026-12-20T08:47:51.218Z

    Done in 307ms

## npm.cmd test

Exit 0 · 2026-12-20T08:48:10.850Z

    ✔ exclusive assignment and pickup guard (13.7304ms)
    ✔ cancellation wins pending approval and GPS cannot regress (0.9375ms)
    ✔ reassignment releases original driver and rejects stale route (1.3265ms)
    ✔ workers require IPC and relay routes are private (1209.0795ms)
    ✔ external database settings cannot start a demo (1.5912ms)
    ✔ service connection scopes reject shared databases (8.9092ms)
    ✔ command limits reset and isolate principals (0.7073ms)
    ✔ courier-dispatch contract maps public commands to actual handlers (12.8213ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (8128.0996ms)
    ✔ malformed event and changed rows roll back together (5059.7262ms)
    ✔ token expiry, audience, revocation and private child environment (12.8473ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (6631.0666ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (11575.6782ms)
    ✔ React dashboard courier-dispatch (953.4843ms)
    ℹ tests 14
    ℹ suites 0
    ℹ pass 14
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 44861.9073

## npm.cmd run test:protected

Exit 0 · 2026-12-20T08:48:29.806Z

    PASS courier_dispatch 8 concurrent requests, scope, role, conflict, ownership and private operation

## npm.cmd run smoke

Exit 0 · 2026-12-20T08:51:37.445Z

    PASS Delivery dispatch route

## npm.cmd run test:browser

Exit 0 · 2026-12-20T08:48:29.201Z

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

The browser test used a fresh profile at two viewport sizes, submitted sample commands, checked API state and reloaded the page before capture. It does not cover all paths, assistive devices or physical mobile browsers. External database permissions, backups, TLS, crash recovery and public hosting remain unverified.
