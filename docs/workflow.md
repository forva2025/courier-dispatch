# Delivery dispatch

Start with the [repository README](../README.md).

Refresh driver 1 before placing a Cafe order. Accept in Kitchen, mark ready, claim, pick up and deliver. Candidates use Euclidean distance on a synthetic grid with restaurants at (0,0) and (5,5). Offers widen every 30 seconds. Driver positions expire after two minutes. Increase sequence with each update.

## Service commands

- **dispatch** · `locate` — Update driver position driver, x, y, sequence
- **orders** · `place` — Order meal restaurant, meal
- **kitchen** · `accept` — Accept order id
- **kitchen** · `ready` — Meal ready id
- **dispatch** · `take` — Claim delivery id, driver
- **dispatch** · `pickup` — Pick up meal id
- **dispatch** · `deliver` — Complete trip id
- **orders** · `cancel` — Cancel pending order id

## Verification

Run `npm test` from this repository.


## Extended workflow

Send up to 100 coordinate pairs and a starting sequence above the last recorded value. The view keeps 500 recent samples across drivers. Reassignment requires an assigned trip before pickup and a free, fresh driver within the current radius. Confirm the previous driver becomes available. GPS coordinates are simulated local grid values.

### Reassign before pickup

POST /v1/dispatch/reassign

    {"id":"1","driver":"2","reason":"Shift ended"}

### Record route samples

POST /v1/dispatch/route

    {"driver":"2","sequence":"10","points":"1,1;2,1;3,2"}

[Access, backup and recovery](OPERATIONS.md)

## Staging verification

Ensure only one driver is busy for the trip. Attempt a stale sequence and a post-pickup handoff. If a driver remains busy after delivery, inspect the trip and status queue before overriding state.

Run `npm run contract` to inspect field definitions and `npm run smoke` to verify the local service flow.

### Release gaps

Add road routing, geospatial indexing, realistic menus and separate courier accounts.
