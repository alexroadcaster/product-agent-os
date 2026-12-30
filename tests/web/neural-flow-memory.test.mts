import assert from 'node:assert/strict';
import {test,type TestContext} from 'node:test';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {m2Fixture} from './m2-fixture.mts';
import {createDecisions} from '../../apps/local-service/src/decisions/service.mts';
import {createSessionHistory} from '../../apps/local-service/src/sessions/service.mts';

async function setup(t:TestContext){
 const f=await m2Fixture(t);
 await writeFile(join(f.root,'api.txt'),'base');
 const task=await f.ready('Read export',{files:[{relativePath:'api.txt',plannedOperation:'read',actualOperation:null}]});
 const decisions=createDecisions({store:f.store});
 const scope={taskId:task.id,taskRevision:task.revision,authorityEpoch:1};
 const history=createSessionHistory(f.store);
 const select={taskId:task.id,profileId:'offline'};
 const read=(memory:'notes'|'decisions'|'both'='both')=>history.taskSnapshot('p',{...select,memory});
 const note=async(id:string,title:string,revision=0,parentId=task.id)=>{
  await f.store.write({projectId:'p',actorId:'local-user',expectedAuthorityEpoch:1,idempotencyKey:id+'-'+revision,
   changes:[{expectedRevision:revision,entity:{kind:'comment',id,parentId,title,body:'Body must stay local'}}]});
  return {sourceId:id,sourceRevision:revision+1};
 };
 const proposal=async(title:string,accept=false)=>{
  const d=await decisions.create('p','owner',{kind:'product',taskId:task.id,title,body:'Decision body stays local',
   expiresInSeconds:600,expectedAuthorityEpoch:1,idempotencyKey:'propose-'+title});
  const saved=accept?(await decisions.respond('p',d.id,'owner',{response:'accept',expectedRevision:d.revision,
    expectedAuthorityEpoch:1,idempotencyKey:'accept-'+title})).decision:d;
  return {sourceId:d.id,sourceRevision:saved.revision};
 };
 return {...f,task,scope,history,select,decisions,read,note,proposal};
}

test('NF11 opt-in notes have no authority and do not expose source bodies',async t=>{
 const f=await setup(t);
 const source=await f.note('check','v2 compatible');
 const control=await f.history.taskSnapshot('p',f.select);
 assert.equal('memory' in control,false);
 await f.decisions.recordMemory('p',f.scope,0,{kind:'note',topic:'api',...source});
 const snapshot=await f.read('notes');
 assert.deepEqual(snapshot.memory?.notes,[{topic:'api',...source,title:'v2 compatible'}]);
 assert.deepEqual(snapshot.memory?.decisions,[]);
 assert.deepEqual(snapshot.decisions,[]);
 assert.doesNotMatch(JSON.stringify(snapshot),/Body must stay local/);
 assert.deepEqual(await f.history.taskSnapshot('p',f.select),control);
});

test('NF11 a draft never displaces an acceptance and removal leaves compatibility alone',async t=>{
 const f=await setup(t);
 const v2=await f.proposal('Use v2',true),v3=await f.proposal('Use v3');
 const record=f.decisions.recordMemory;
 await record('p',f.scope,0,{kind:'note',topic:'api',...await f.note('test','v2 compatible')});
 await record('p',f.scope,1,{kind:'decision',topic:'api',...v2});
 await assert.rejects(record('p',f.scope,2,{kind:'decision',topic:'api',...v3}),{code:'MEMORY_SOURCE_INVALID'});
 const before=await f.read();
 assert.deepEqual(before.memory?.decisions,[{topic:'api',...v2,title:'Use v2',status:'accepted'}]);
 assert.doesNotMatch(JSON.stringify(before),/Decision body stays local|Use v3/);
 assert.equal((await f.read('decisions')).memory?.notes.length,0);
 const row=(await f.store.get('p',v2.sourceId))!;
 await f.store.write({projectId:'p',actorId:'synthetic-owner',expectedAuthorityEpoch:1,idempotencyKey:'delete-v2',
  changes:[{entity:{kind:'settings',id:row.id,data:row.data},expectedRevision:row.revision,delete:true}]});
 const after=await f.read();
 assert.equal(after.coverage,'partial');
 assert.deepEqual(after.memory?.decisions,[]);
 assert.equal(after.memory?.notes[0].title,'v2 compatible');
 assert.doesNotMatch(JSON.stringify(after),/Use v2|Use v3/);
});

test('NF11 replacement preserves revisions and expiry or withdrawal cannot resurrect an older note',async t=>{
 const f=await setup(t),a=await f.note('a','A'),b=await f.note('b','B');
 let now=1000;
 const d=createDecisions({store:f.store,now:()=>now});
 const record=d.recordMemory;
 await record('p',f.scope,0,{kind:'note',topic:'api',...a});
 await record('p',f.scope,1,{kind:'note',topic:'api',...b,expiresAt:2000});
 const read=()=>createSessionHistory(f.store,()=>now).taskSnapshot('p',{...f.select,memory:'notes'});
 assert.deepEqual((await read()).memory?.notes.map(row=>row.title),['B']);
 now=2000;
 assert.deepEqual((await read()).memory?.notes,[]);
 await record('p',f.scope,2,{kind:'note',topic:'api',...b});
 await record('p',f.scope,3,{kind:'note',topic:'api',withdraw:true});
 assert.deepEqual((await f.read()).memory?.notes,[]);
 const log=await d.memoryHistory('p',f.scope);
 assert.deepEqual(log.map(row=>row.sourceId),['a','b','b',null]);
 assert.doesNotMatch(JSON.stringify(log),/Body must stay local/);
 await assert.rejects(record('p',f.scope,2,{kind:'note',topic:'api',...a}),{code:'MEMORY_REVISION_CONFLICT'});
});

test('NF11 scope, source revision, category, epoch and input boundaries fail closed',async t=>{
 const f=await setup(t),other=await f.ready('Foreign task');
 const a=await f.note('a','revision one'),foreign=await f.note('b','foreign',0,other.id);
 const save=f.decisions.recordMemory;
 const change={kind:'note',topic:'api',...a} as const;
 for(const invalid of [{...change,...foreign},{...change,kind:'decision'},{...change,sourceRevision:2},
  {...change,topic:'../escape'},{...change,raw_chat:'no'},{...change,expiresAt:0},
  {...change,...await f.note('hidden','sk-testSyntheticCanary12345')}]){
   await assert.rejects(save('p',f.scope,0,invalid),/MEMORY_/);
 }
 await assert.rejects(save('p',{...f.scope,authorityEpoch:2},0,change),/MEMORY_SCOPE/);
 await assert.rejects(save('p',{...f.scope,taskRevision:99},0,change),/MEMORY_SCOPE/);
 await save('p',f.scope,0,change);
 await f.note('a','revision two',1);
 const stale=await f.read();
 assert.equal(stale.coverage,'partial');
 assert.deepEqual(stale.memory?.notes,[]);
 assert.doesNotMatch(JSON.stringify(stale),/revision one|revision two/);
});

test('NF11 one writer wins at the same memory revision, and the snapshot respects its original byte ceiling',async t=>{
 const f=await setup(t);
 const sources=await Promise.all([f.note('first','A'),f.note('second','B')]);
 const results=await Promise.allSettled(sources.map(source=>f.decisions.recordMemory('p',f.scope,0,
   {kind:'note',topic:'api',...source})));
 assert.equal(results.filter(r=>r.status==='fulfilled').length,1);
 assert.equal((await f.read()).memory?.notes.length,1);
 const small=await f.history.taskSnapshot('p',{...f.select,memory:'both',byteLimit:512});
 assert.deepEqual(small.gaps,['byte_limit']);
 assert.equal(small.memory,undefined);
});

test('NF11 a bounded reference journal keeps a withdrawal slot for every active topic',async t=>{
 const f=await setup(t),source=await f.note('source','Check scope');
 const event={kind:'note',topic:'api',...source};
 const save=f.decisions.recordMemory;
 await save('p',f.scope,0,event);
 const read=f.store.get;
 f.store.get=async (p,id)=>{
  const row=await read(p,id);
  if(!row||row.data.category!=='paos_task_memory_v1')return row;
  const entries=Array(255).fill((row.data.entries as unknown[])[0]);
  return {...row,revision:entries.length,data:{...row.data,entries}};
 };
 await assert.rejects(save('p',f.scope,255,event),{code:'MEMORY_HISTORY_FULL'});
});

test('NF12 learning input is bound to a current snapshot, with opaque source identities and no raw notes',async t=>{
 const f=await setup(t);
 const note=await f.note('source-a','Private note title');
 const record=f.decisions.recordMemory;
 await record('p',f.scope,0,{kind:'note',topic:'first',...note});
 await record('p',f.scope,1,{kind:'note',topic:'repeat',...note});
 const doc=await f.read('notes');
 const {learningInput}=await import('../../apps/local-service/src/project-analysis/learning-input.mts');
 const input=learningInput(doc,'person-a');
 assert.equal(input.observations[0].source,input.observations[1].source);
 assert.notEqual(input.actor,learningInput(doc,'person-b').actor);
 assert.notEqual(input.constraints,learningInput({...doc,exceptions:['Offline only']},'person-a').constraints);
 assert.notEqual(input.constraints,learningInput({...doc,sourceRevision:'new-version'},'person-a').constraints);
 assert.notEqual(input.constraints,learningInput({...doc,decisions:[{id:'d',revision:2,response:'return'}]},'person-a').constraints);
 assert.doesNotMatch(JSON.stringify(input),/Private note|source-a|person-a|Read export|Body must/);
 assert.throws(()=>learningInput({...doc,coverage:'partial'},'person-a'),/MEMORY_INPUT_UNAVAILABLE/);
 assert.throws(()=>learningInput({...doc,memory:undefined},'person-a'),/MEMORY_INPUT_UNAVAILABLE/);
 assert.throws(()=>learningInput(doc,''),/MEMORY_INPUT_UNAVAILABLE/);
});
