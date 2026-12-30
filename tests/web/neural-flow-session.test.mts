import assert from 'node:assert/strict';
import {test,type TestContext} from 'node:test';
import {writeFile,unlink} from 'node:fs/promises';
import {join} from 'node:path';
import {m2Fixture} from './m2-fixture.mts';
import {createSessionHistory} from '../../apps/local-service/src/sessions/service.mts';
import {createDecisions} from '../../apps/local-service/src/decisions/service.mts';

async function setup(t:TestContext){
 const f=await m2Fixture(t);
 const path=join(f.root,'map.txt');
 await writeFile(path,'private contents never copied');
 const task=await f.ready('Start faster',{productValue:'Keep map access',risks:['Never remove offline mode'],
  files:[{relativePath:'map.txt',plannedOperation:'modify',actualOperation:null}]});
 const params={taskId:task.id,profileId:'offline'};
 return {...f,path,task,params,service:createSessionHistory(f.store)};
}

test('NF09 scope, local owner references, absent files and byte cap',async t=>{
 const f=await setup(t);
 const other=await f.ready('Other');
 const decisions=createDecisions({store:f.store});
 async function decide(taskId:string){
  const entry=await decisions.create('p','owner',{kind:'product',taskId,title:'Choice',body:'Private discussion',
   expiresInSeconds:60,expectedAuthorityEpoch:1,idempotencyKey:'create-'+taskId});
  await decisions.respond('p',entry.id,'owner',{expectedRevision:entry.revision,expectedAuthorityEpoch:1,
   response:'return',idempotencyKey:'reject-'+taskId});
  return entry.id;
 }
 const id=await decide(f.task.id),foreign=await decide(other.id);
 const snapshot=await f.service.taskSnapshot('p',{...f.params,decisionIds:[id]});
 assert.equal(snapshot.coverage,'observed');
 assert.equal(snapshot.schemaVersion,'paos_task_snapshot_v1');
 assert.equal(snapshot.authorityEpoch,1);
 assert.deepEqual(snapshot.decisions.map(row=>[row.id,row.response]),[[id,'return']]);
 assert.doesNotMatch(JSON.stringify(snapshot),/private contents|Private discussion|canonicalRoot|rootIdentity/);
 assert.ok(Buffer.byteLength(JSON.stringify(snapshot))<=snapshot.byteLimit);
 const mismatch=await f.service.taskSnapshot('p',{...f.params,decisionIds:[foreign]});
 assert.equal(mismatch.coverage,'partial');
 assert.ok(!JSON.stringify(mismatch).includes(foreign));
 const small=await f.service.taskSnapshot('p',{...f.params,byteLimit:512});
 assert.equal(small.coverage,'partial');
 assert.deepEqual(small.gaps,['byte_limit']);
 assert.ok(Buffer.byteLength(JSON.stringify(small))<=512);
 await unlink(f.path);
 const removed=await f.service.taskSnapshot('p',f.params);
 assert.equal(removed.coverage,'partial');
 assert.ok(removed.gaps.includes('missing_source'));
 assert.equal(removed.sourceRevision,null);
});

test('NF09 file drift between the evidence and the second read cannot publish a mixed snapshot',async t=>{
 const f=await setup(t),read=f.store.methodologyEvidenceRows;
 let changed=false;
 f.store.methodologyEvidenceRows=async (...args)=>{
  const result=await read(...args);
  if(!changed){changed=true;await writeFile(f.path,'changed during read');}
  return result;
 };
 const snapshot=await f.service.taskSnapshot('p',f.params);
 assert.equal(changed,true);
 assert.equal(snapshot.coverage,'partial');
 assert.deepEqual(snapshot.gaps,['scope_changed']);
 assert.deepEqual(snapshot.checks,[]);
 assert.equal((await f.service.taskSnapshot('p',f.params)).coverage,'observed');
});

test('NF09 project and revision fences exclude foreign data and races',async t=>{
 const f=await setup(t),read=f.store.runtimeFileScope;
 f.store.runtimeFileScope=async (...args)=>{
  const scope=await read(...args);
  return {...scope,task:{...scope.task!,projectId:'foreign'}};
 };
 await assert.rejects(f.service.taskSnapshot('p',f.params),{code:'TASK_NOT_FOUND'});
 f.store.runtimeFileScope=read;
 const fresh=f.store.projectFreshness;
 let seq=0;
 f.store.projectFreshness=async p=>({...await fresh(p),throughSeq:++seq});
 const drift=await f.service.taskSnapshot('p',f.params);
 assert.equal(drift.coverage,'partial');
 assert.equal(drift.goal,null);
});

test('NF09 a changed authority epoch invalidates a snapshot even with the same project generation',async t=>{
 const f=await setup(t),read=f.store.runtimeFileScope;
 let reads=0;
 f.store.runtimeFileScope=async (...args)=>{
  const result=await read(...args);
  return {...result,project:{...result.project!,authorityEpoch:++reads<3?1:2}};
 };
 const snapshot=await f.service.taskSnapshot('p',f.params);
 assert.deepEqual(snapshot.gaps,['scope_changed']);
 assert.equal(snapshot.goal,null);
});

test('NF10 every resume cause keeps the main task and exceptions without copying the latest side question',async t=>{
 const f=await setup(t);
 await f.store.write({projectId:'p',actorId:'user',idempotencyKey:'aside',expectedAuthorityEpoch:1,changes:[
  {expectedRevision:0,entity:{kind:'session',id:'s'}},
  {expectedRevision:0,entity:{kind:'message',parentId:'s',id:'question',body:'Unrelated side question',data:{role:'user'}}},
 ]});
 const before=await f.store.projectFreshness('p');
 for(const cause of ['compaction','new_session','model_change','interruption'] as const){
  const handoff=await f.service.resumeTask('p',f.params,cause);
  assert.equal(handoff.cause,cause);
  assert.equal(handoff.snapshot.goal,'Keep map access');
  assert.deepEqual(handoff.snapshot.exceptions,['Never remove offline mode']);
  assert.deepEqual(handoff.pending,['AC-1']);
  assert.equal(handoff.next,'review_open');
  assert.doesNotMatch(JSON.stringify(handoff),/Unrelated side question/);
 }
 assert.deepEqual(await f.store.projectFreshness('p'),before);
 await unlink(f.path);
 assert.equal((await f.service.resumeTask('p',f.params,'interruption')).next,'refresh_scope');
});
