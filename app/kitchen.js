import {check,find,qty} from '../core/db.js'
export default {seed:{jobs:[]},actions:{
 newOrder(s,a){s.jobs.push(a)},
 accept(s,a,e){const r=find(s.jobs,a.id);check(r.status==='pending');r.status='requested';e('orders','approve',a)},
 decision(s,a,e){const r=find(s.jobs,a.id);r.status=a.status;if(a.status==='accepted')e('dispatch','offer',r)},
 ready(s,a,e){const r=find(s.jobs,a.id);check(r.status==='accepted');r.status='ready';e('dispatch','ready',a)}
}}
