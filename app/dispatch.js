import {check,find,qty} from '../core/db.js'
function nearby(s,r,t){
 const origin=r.restaurant==='Cafe'?0:5
 r.candidates=s.drivers.filter(d=>t-d.seen<120000&&!d.busy&&Math.hypot(d.x-origin,d.y-origin)<=r.radius).map(d=>d.id)
 r.until=t+30000
}
export default {seed:{drivers:Array.from({length:10},(_,i)=>({id:String(i+1),x:i,y:i,seen:Date.now(),sequence:0})),trips:[],changes:[],tracks:[]},actions:{
 reassign(s,a,e,t){
  const r=find(s.trips,a.id),d=find(s.drivers,a.driver)
  check(r.status==='assigned'&&!d.busy&&t-d.seen<120000,'Only fresh, free drivers before pickup')
  const origin=r.restaurant==='Cafe'?0:5
  check(Math.hypot(d.x-origin,d.y-origin)<=r.radius,'Outside dispatch radius')
  s.changes.push({...a,from:r.driver,at:t})
  find(s.drivers,r.driver).busy=false
  d.busy=true;r.driver=d.id;e('orders','status',r)
 },
 route(s,a,e,t){
  const d=find(s.drivers,a.driver),points=a.points.split(';')
  const first=qty(a.sequence)
  check(first>d.sequence&&points.length<=100&&Number.isSafeInteger(first+points.length))
  for(const [i,point] of points.entries()){
   const parts=point.split(',')
   check(parts.length===2&&parts.every(p=>p.trim()&&Number.isFinite(+p)&&Math.abs(+p)<=1000),'Use x,y;x,y')
   Object.assign(d,{x:+parts[0],y:+parts[1],sequence:first+i,seen:t})
   s.tracks.push({driver:d.id,x:d.x,y:d.y,sequence:d.sequence})
  }
  s.tracks=s.tracks.slice(-500)
 },
 locate(s,a,e,t){const d=find(s.drivers,a.driver);check(qty(a.sequence)>d.sequence&&Number.isFinite(+a.x+ +a.y));Object.assign(d,{x:+a.x,y:+a.y,seen:t,sequence:+a.sequence})},
 offer(s,a,e,t){const r={id:a.id,restaurant:a.restaurant,radius:5,status:'offered'};nearby(s,r,t);s.trips.push(r)},
 tick(s,a,e,t){for(const r of s.trips)if(r.status==='offered'&&t>=r.until){r.radius+=5;nearby(s,r,t)}},
 ready(s,a){find(s.trips,a.id).ready=true},
 take(s,a,e,t){const r=find(s.trips,a.id),d=find(s.drivers,a.driver);check(!d.busy&&t-d.seen<120000&&r.status==='offered'&&r.until>t&&r.candidates.includes(a.driver),'Driver unavailable');r.driver=a.driver;r.status='assigned';d.busy=true;e('orders','status',r)},
 pickup(s,a,e){const r=find(s.trips,a.id);check(r.ready&&r.status==='assigned');r.status='picked up';e('orders','status',r)},
 deliver(s,a,e){const r=find(s.trips,a.id);check(r.status==='picked up');find(s.drivers,r.driver).busy=false;r.status='delivered';e('orders','status',r)}
}}
