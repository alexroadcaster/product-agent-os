import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRuntimeRouteSelector} from '../../apps/local-service/src/runtime/route-selector.ts';
import * as trial from '../../apps/local-service/src/execution-recipes/cost-trial.mts';

test('NF21 one budget per snapshot, only an external failure changes the next step',()=>{
 const trace=['failed','passed'] as const;
 const run=(mode:'direct'|'fixed'|'adaptive',cap:number)=>trial.depth('r1',mode,cap,()=>false,(_,i)=>trace[i]);
 assert.deepEqual(run('direct',3).steps,['solve']);
 assert.deepEqual(run('fixed',3).steps,['solve','review']);
 assert.deepEqual(run('adaptive',3).steps,['solve','repair']);
 assert.equal(run('adaptive',1).stop,'limit');
 assert.deepEqual(trial.depth('r1','adaptive',3,()=>false,()=>'passed').steps,['solve']);
 assert.equal(trial.depth('r1','adaptive',3,()=>false,()=>'self_report').stop,'unverified');
 let called=0;
 const cancelled=trial.depth('r1','adaptive',3,()=>called>0,()=>{called++;return 'failed';});
 assert.equal(cancelled.stop,'cancelled');assert.equal(called,1);
 assert.throws(()=>run('adaptive',0));
 const sample=[run('adaptive',1),run('adaptive',3)];
 assert.deepEqual(trial.depthMetrics(sample,[10,32]),{verified:1,overhead:1,p95:32});
 assert.throws(()=>trial.depthMetrics(sample,[12]),/measurement/);
});

test('NF22 replay handoffs without duplicate writes, expanded scope or cancelled resumption',()=>{
 const a={worker:'a',scope:['x','y'],commit:['x'],cost:2,ms:4,handoff:1,state:'interrupted'} as const;
 const b={worker:'b',scope:['x'],commit:['x'],cost:3,ms:5,handoff:1,state:'done',replaces:'a'} as const;
 const replay=(mode:'single'|'serial'|'parallel',rows:trial.Work[])=>trial.delegate(mode,rows,{cost:1,ms:2});
 const recovered=replay('parallel',[a,b]);
 assert.deepEqual(recovered.writes,['x']);assert.equal(recovered.duplicates,1);
 assert.equal(recovered.cost,6);assert.equal(recovered.elapsed,13);
 assert.throws(()=>replay('serial',[a,{...b,scope:['z']}]),/scope/);
 assert.throws(()=>replay('serial',[{...a,state:'cancelled'},b]),/cancelled/);
 assert.throws(()=>replay('serial',[a,b,{...b,worker:'c'}]),/predecessor/);
 const first={...a,state:'done'} as const;
 const next={...b,replaces:undefined,scope:['z'],commit:['z']};
 assert.equal(replay('parallel',[first,next]).elapsed,8);
 assert.equal(replay('serial',[first,next]).elapsed,13);
 assert.equal(replay('single',[first,next]).elapsed,11);
 const coupled=replay('parallel',[first,{...next,scope:['y'],commit:['y']}]);
 assert.equal(coupled.conflicts,1);assert.equal(coupled.elapsed,13);
});

test('NF23 paired held-out policies charge cache, failures and retries, missing App stays missing',async()=>{
 const step={actual:'small',route:'codex_app_agent',uncached:2,cached:1,accepted:false} as const;
 const row={id:'t1',kind:'easy',split:'heldout',route:step.route,
  traces:{small:[step,{...step,accepted:true}],large:[{...step,actual:'large',uncached:9,accepted:true}]}} as const;
 const staticPlan=trial.routeCosts([row],'large',{});
 const policy=trial.routeCosts([row],'large',{easy:'small'});
 assert.equal(policy.perAccepted,6);assert.equal(staticPlan.perAccepted,10);
 assert.equal(policy.classes.easy.accepted,1);assert.equal(policy.calls,2);
 assert.deepEqual(policy.actual,['small','small']);
 assert.throws(()=>trial.routeCosts([row,row],'large',{}),/duplicate/);
 assert.throws(()=>trial.routeCosts([{...row,traces:{large:[step]}}],'large',{}),/mismatch/);
 assert.throws(()=>trial.routeCosts([{...row,traces:{small:[{...step,route:'local_api_byok'}]}}],'small',{}),/mismatch/);
 const missing=trial.routeCosts([row],'unavailable',{});
 assert.equal(missing.missing,1);assert.equal(missing.perAccepted,null);
 const calls:string[]=[];
 const port=(name:string)=>({connection:{status:()=>({}),connect:async()=>{},disconnect:async()=>{}},
  runtime:{snapshot:async()=>({}),dispatch:async()=>{calls.push(name);throw Error('unavailable');}}});
 const selector=createRuntimeRouteSelector({app:port('app'),api:port('api'),assertProfile:async()=>{},
  beforeApiConnect:async()=>{},assertNoForeignUnresolved:async()=>{}});
 await assert.rejects(selector.runtime.dispatch('send',{}),/unavailable/);
 assert.deepEqual(calls,['app']);
});
