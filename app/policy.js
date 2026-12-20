import {identity,allowRead} from '../core/boundary.js'
export const roles={
 "dispatch.locate": "admin",
 "orders.place": "operator",
 "kitchen.accept": "admin",
 "kitchen.ready": "admin",
 "dispatch.take": "admin",
 "dispatch.pickup": "admin",
 "dispatch.deliver": "admin",
 "orders.cancel": "operator",
 "dispatch.reassign": "admin",
 "dispatch.route": "admin"
}
const cols={
 "orders": [
  "orders"
 ],
 "kitchen": [
  "jobs"
 ],
 "dispatch": [
  "drivers",
  "trips",
  "changes",
  "tracks"
 ]
}
import {requireValue} from '../core/access.js'
const owners={cancel:['orders','createdBy']}
export function bind(cmd,user){
 if(user.demo)return
 if(cmd.op==='read')cmd.args.user=user.name
 if(["place"].includes(cmd.op))cmd.args.createdBy=user.name
}
export function authorize(state,cmd){
 const user=cmd.principal
 identity(user)
 const minimum=roles[cmd.to+'.'+cmd.op]
 requireValue(minimum&&(user.role==='admin'||user.role==='operator'&&minimum==='operator'),403,'Operation denied')
 if(user.role==='admin')return
 const rule=owners[cmd.op]
 if(!rule){
  requireValue(sharedOperations.has(cmd.to+'.'+cmd.op),403,'Unclassified operation')
  return
 }
 const [collection,field]=rule
 const record=state[collection]?.find(x=>x.id===cmd.args.id)
 const owner=record?.[field]
 const shared=false
 requireValue(record&&(owner===user.name||shared),403,'Resource access denied')
}
export function projectView(service,data,user){
 allowRead(service,user)
 data=Object.fromEntries(Object.entries(data).filter(([k])=>cols[service].includes(k)))
 if(user.role==='admin')return data
 const own=(collection,key)=>{data[collection]=data[collection].filter(x=>x[key]===user.name)}
 if(service==='kitchen')data.jobs=[]
 if(service==='dispatch'){data.trips=[];data.changes=[];data.tracks=[];data.drivers=[]}
 if(service==='orders')own('orders','createdBy')
 return data
}

const sharedOperations=new Set([
 "orders.place"
])
