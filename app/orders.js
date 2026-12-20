import {check,find,qty} from '../core/db.js'
export default {seed:{orders:[]},actions:{
 place(s,a,e){const r={...a,id:String(s.orders.length+1),price:a.meal==='Soup'?500:700,status:'pending'};s.orders.push(r);e('kitchen','newOrder',r)},
 cancel(s,a,e){const r=find(s.orders,a.id);check(r.status==='pending');r.status='cancelled';e('kitchen','decision',r)},
 approve(s,a,e){const r=find(s.orders,a.id);if(r.status==='pending')r.status='accepted';e('kitchen','decision',r)},
 status(s,a){find(s.orders,a.id).status=a.status}
}}
