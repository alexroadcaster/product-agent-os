import assert from 'node:assert/strict';
import {test} from 'node:test';
import {join} from 'node:path';
import {writeFile,readFile} from 'node:fs/promises';
import {m2Fixture} from './m2-fixture.mts';
import {createDecisions} from '../../apps/local-service/src/decisions/service.mts';
import {createSessionHistory} from '../../apps/local-service/src/sessions/service.mts';
import {withTaskGoal} from '../../apps/local-service/src/runtime/task-goal.mts';
import {createRuntimeRouteSelector} from '../../apps/local-service/src/runtime/route-selector.ts';
import * as trial from './neural-flow-composition.mts';

test('NF25 each candidate, class and mechanism has a gap, no evidence pooled or promoted',async()=>{
 const {tasks}=JSON.parse(await readFile(new URL('../../docs/planning/neural-flow-integration.json',import.meta.url),'utf8'));
 const effects=tasks.slice(2,24).map((r:{id:string;model_effect:string})=>({id:r.id,effect:r.model_effect}));
 const matrix=trial.decisionMatrix(effects);
 assert.equal(matrix.length,264);
 assert.equal(new Set(matrix.map(row=>[row.model,row.kind,row.id].join(':'))).size,264);
 assert.ok(matrix.every(row=>row.effect==='insufficient_evidence'&&row.release==='hold'&&row.human==='not_observed'));
 assert.throws(()=>trial.decisionMatrix(effects.slice(1)),/missing/);
 assert.throws(()=>trial.decisionMatrix([...effects.slice(1),effects[1]]),/missing/);
 assert.throws(()=>trial.decisionMatrix([{...effects[0],effect:'win'},...effects.slice(1)]),/unscoped/);
});

for(const name of ['calendar','reader']){
 test('NF25 '+name+' isolated composition and rollback preserve route, source, checks and accepted decision',async t=>{
  const f=await m2Fixture(t);
  await writeFile(join(f.root,'fixture.txt'),name);
  const task=await f.ready(name,{productValue:'Keep keyboard access'});
  const decisions=createDecisions({store:f.store});
  const decision=await decisions.create('p','owner',{kind:'product',taskId:task.id,title:'Keep shortcut',body:'private rationale',
   expiresInSeconds:600,expectedAuthorityEpoch:1,idempotencyKey:'proposal'});
  const {decision:accepted}=await decisions.respond('p',decision.id,'owner',{response:'accept',expectedRevision:decision.revision,
   expectedAuthorityEpoch:1,idempotencyKey:'accept'});
  await decisions.recordMemory('p',{taskId:task.id,taskRevision:task.revision,authorityEpoch:1},0,
   {kind:'decision',topic:'shortcut',sourceId:accepted.id,sourceRevision:accepted.revision});
  const port={connection:{status:()=>({}),connect:async()=>{},disconnect:async()=>{}},
   runtime:{snapshot:async()=>({}),dispatch:async()=>{throw Error('unexpected dispatch');}}};
  const selector=createRuntimeRouteSelector({app:port,api:port,assertProfile:async()=>{},
   beforeApiConnect:async()=>{},assertNoForeignUnresolved:async()=>{}});
  const profile={projectId:'p',productValue:String(task.data.productValue),technicalValue:String(task.data.technicalValue)};
  const report=await trial.compareArms(async flags=>{
   const history=createSessionHistory(f.store);
   const snapshot=await history.taskSnapshot('p',{taskId:task.id,profileId:'offline',decisionIds:[accepted.id],
    ...(flags.includes('NF11')?{memory:'decisions' as const}:{})});
   const context=withTaskGoal({title:name},profile,'p','app',flags.includes('NF03')
    ?{projectId:'p',route:'app',field:'productValue'}:undefined,x=>x);
   return {route:selector.connection.status().route,context,snapshot};
  });
  assert.equal(report.technical,'passed');assert.equal(report.human,'not_observed');
  assert.equal(report.recommendation,'hold');assert.equal(report.winner,null);
  assert.equal(report.arms.length,6);
  const full=report.arms.find(a=>a.arm==='combined')!;
  assert.equal(full.result.context.productValue,'Keep keyboard access');
  assert.equal(full.result.snapshot.memory?.decisions[0].sourceId,accepted.id);
  assert.deepEqual(report.arms[0].result,report.arms.at(-1)?.result);
  assert.equal(report.arms.at(-1)?.result.snapshot.decisions[0].response,'accept');
  assert.doesNotMatch(JSON.stringify(report),/private rationale/);
  const control=report.arms[0].result;
  for(const change of ['route','decision','bytes','delivery']){
   let calls=0;
   await assert.rejects(trial.compareArms(async()=>{
    const result=structuredClone(report.arms[calls++].result);
    if(calls===6&&change==='route')result.route='local_api_byok';
    if(calls===3&&change==='decision')result.snapshot.decisions=[];
    if(calls===6&&change==='bytes')result.context.title='drift';
    if(calls===3&&change==='delivery')return control;
    return result;
   }),/drift|delivery/);
  }
 });
}
