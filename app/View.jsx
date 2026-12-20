import React,{useState} from 'react'
function Dashboard({s,submit}){
return <article><h2>Courier positions</h2><svg viewBox="-1 -1 12 12" width="340" style={{maxWidth:'100%',background:'#ecf5ee'}} role="img" aria-label="Driver grid">
{[0,5].map(n=><rect key={n} x={n-.45} y={n-.45} width=".9" height=".9" fill="#ffab50"/>)}
{s.dispatch.drivers.map(d=><g key={d.id} transform={'translate('+d.x+' '+d.y+')'}><circle r=".36" fill={d.busy?'#992935':Date.now()-d.seen>120000?'#888':'#116650'}/><text textAnchor="middle" y=".14" fontSize=".4" fill="white">{d.id}</text></g>)}</svg><p>Orange squares mark Cafe and Deli. Green drivers are available, red drivers are assigned and grey positions have expired.</p></article>
}

export default function View({s,submit}){
 return <><article><h2>Driver routes</h2>
 {s.dispatch.tracks.length?<svg viewBox="-1 -1 12 12" width="260" role="img" aria-label="Recent route traces" style={{background:'#eef6f5'}}>
 {Array.from({length:11},(_,i)=><path key={i} stroke="#d0e2df" strokeWidth=".03" d={'M0 '+i+'h10 M'+i+' 0v10'}/>)}
 {s.dispatch.drivers.map(d=><polyline key={d.id} points={s.dispatch.tracks.filter(r=>r.driver===d.id).map(p=>p.x+','+p.y).join(' ')} stroke="#12695a" strokeWidth=".12" fill="none"/>)}
 {s.dispatch.tracks.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r=".17" fill="#ca5b23"/>)}
 </svg>:<p>Record a route sample to trace a courier on the local grid.</p>}
 <p>{s.dispatch.changes.length} manual handoffs · {s.dispatch.tracks.length} retained samples</p></article><Dashboard s={s} submit={submit}/></>
}
