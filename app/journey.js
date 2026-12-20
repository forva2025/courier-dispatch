export const steps=[["locate",1050],["place",1050],["accept",1050],["ready",1050],["take",1050],["pickup",1050],["route",1050]]
export const verify=s=>s.dispatch.trips[0]?.status==="picked up"&&s.dispatch.tracks.length>=3
