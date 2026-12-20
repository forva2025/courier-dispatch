export const portDefault=4170
export const project={
  "id": "courier_dispatch",
  "race": 1,
  "collection": "orders",
  "base": 0,
  "denial": [
    "orders",
    "cancel",
    {
      "id": "1"
    }
  ],
  "services": [
    "orders",
    "kitchen",
    "dispatch"
  ],
  "delay": 500
}
export const edges={
  "dispatch": [
    "orders.status"
  ],
  "kitchen": [
    "orders.approve",
    "dispatch.offer",
    "dispatch.ready"
  ],
  "orders": [
    "kitchen.newOrder",
    "kitchen.decision"
  ]
}
export const workspace=process.env.LAB_WORKSPACE||'demo'
if(!/^[a-z][a-z0-9_]{0,30}$/.test(workspace))throw Error('Invalid workspace')
