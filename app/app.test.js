import test from 'node:test'
import assert from 'node:assert/strict'
import {lab} from '../core/test.js'
import app from './app.js'
const id={id:'1'}
test('exclusive assignment and pickup guard',()=>{
 const {act}=lab(app);act('orders','place',{restaurant:'Cafe'});act('kitchen','accept',id)
 act('dispatch','take',{...id,driver:'1'})
 assert.throws(()=>act('dispatch','take',{...id,driver:'2'}))
 assert.throws(()=>act('dispatch','pickup',id))
 act('kitchen','ready',id);act('dispatch','pickup',id);act('dispatch','deliver',id)
})
test('cancellation wins pending approval and GPS cannot regress',()=>{
 const {act,run,drain,state}=lab(app);act('orders','place',{})
 run('kitchen','accept',id);run('orders','cancel',id);drain()
 assert.equal(state.dispatch.trips.length,0)
 const pos={driver:'1',x:0,y:0,sequence:10};act('dispatch','locate',pos)
 assert.throws(()=>act('dispatch','locate',{...pos,sequence:9}))
})

test('reassignment releases original driver and rejects stale route',()=>{
 const {act,state}=lab(app)
 act('orders','place',{restaurant:'Cafe'});act('kitchen','accept',id)
 act('dispatch','take',{...id,driver:'1'})
 const path={driver:'2',sequence:8,points:'1,2;2,2'}
 act('dispatch','route',path);assert.throws(()=>act('dispatch','route',path))
 act('dispatch','reassign',{...id,driver:'2'})
 assert.equal(state.dispatch.drivers[0].busy,false)
 act('kitchen','ready',id);act('dispatch','pickup',id)
 assert.throws(()=>act('dispatch','reassign',{...id,driver:'1'}))
})
