import orders from './orders.js'
import kitchen from './kitchen.js'
import dispatch from './dispatch.js'
export default {title:"Delivery dispatch",services:{orders,kitchen,dispatch},tools:[
  [
    "dispatch",
    "reassign",
    "Reassign before pickup",
    {
      "id": "1",
      "driver": "2",
      "reason": "Shift ended"
    }
  ],
  [
    "dispatch",
    "route",
    "Record route samples",
    {
      "driver": "2",
      "sequence": "10",
      "points": "1,1;2,1;3,2"
    }
  ]
],forms:[
  [
    "dispatch",
    "locate",
    "Update driver position",
    {
      "driver": "1",
      "x": "1",
      "y": "2",
      "sequence": "1"
    }
  ],
  [
    "orders",
    "place",
    "Order meal",
    {
      "restaurant": [
        "Cafe",
        "Deli"
      ],
      "meal": [
        "Soup",
        "Salad"
      ]
    }
  ],
  [
    "kitchen",
    "accept",
    "Accept order",
    {
      "id": "1"
    }
  ],
  [
    "kitchen",
    "ready",
    "Meal ready",
    {
      "id": "1"
    }
  ],
  [
    "dispatch",
    "take",
    "Claim delivery",
    {
      "id": "1",
      "driver": "1"
    }
  ],
  [
    "dispatch",
    "pickup",
    "Pick up meal",
    {
      "id": "1"
    }
  ],
  [
    "dispatch",
    "deliver",
    "Complete trip",
    {
      "id": "1"
    }
  ],
  [
    "orders",
    "cancel",
    "Cancel pending order",
    {
      "id": "1"
    }
  ]
]}
