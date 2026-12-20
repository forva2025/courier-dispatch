import React from 'react'
export default function Focus({s,submit,forms}){
 const records=s.dispatch.trips.filter(r=>r.status!=="delivered")
 const allowed=forms.some(f=>f[0]==="dispatch"&&f[1]==="deliver")
 return <article className="focus">
  <h2>Active deliveries</h2>
  {!records.length&&<p>Accept a meal order in the kitchen to see dispatch offers.</p>}
  {records.slice(-6).reverse().map((r,i)=><div className="focusRow" key={i}>
   <div><strong>{r.restaurant+" · order "+r.id}</strong><div>{r.status+" · courier "+(r.driver||"unassigned")}</div></div>
   {allowed&&(r.status==="picked up")&&<button onClick={()=>submit({to:'dispatch',op:'deliver',args:{id:r.id}})}>Confirm delivery</button>}
  </div>)}
 </article>
}
