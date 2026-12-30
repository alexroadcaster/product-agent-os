import assert from 'node:assert/strict';
import {test} from 'node:test';
import {m2Fixture} from './m2-fixture.mts';
import {createDecisions} from '../../apps/local-service/src/decisions/service.mts';
import {readMethodologyEvidence} from '../../apps/local-service/src/project-analysis/methodology-evidence.mts';
import {reviewTask, type ReviewInput} from '../../packages/contracts/issues/task-review.ts';
import {reviseStep} from '../../packages/contracts/workflows/plan-review.ts';
import {claimTable} from '../../packages/contracts/artifacts/claim-table.ts';

const scope={projectId:'p',taskId:'task',taskRevision:2};
const request:ReviewInput={
 ...scope,request:'Ускорить старт',criteria:['Карта остаётся доступной'],documents:['Опубликовать исходники'],
 interpretation:'Удалить карту',recommendation:'Загружать карту после первого кадра',
 tradeoff:{assumption:'Человек начинает с поиска адреса',question:'Что нужно сразу после запуска?'},
 ambiguity:'Когда карта должна стать доступна?',irreversible:true,
 plan:{alternative:'Загрузка по запросу',revisit:'Время до первого движения карты растёт',
  steps:[{id:'api',action:'Читать /v1/map'},{id:'layout',action:'Сохранить кнопку карты'}]},
};
const simple={...request,request:'Исправить опечатку',criteria:['Исправлен заголовок'],documents:[],
 recommendation:'Исправить заголовок',interpretation:null,ambiguity:null,irreversible:false,tradeoff:null,plan:null};

test('NF04 user intent, possible interpretation and pasted content have separate provenance',()=>{
 const baseline=reviewTask(request,'plain');
 const review=reviewTask(request,'full');
 assert.equal(baseline.recommendation,review.recommendation);
 assert.equal(baseline.boundary,undefined);
 assert.deepEqual(review.boundary?.requirements,request.criteria);
 assert.equal(review.boundary?.hypothesis,'Удалить карту');
 assert.equal(review.boundary?.unresolved,request.ambiguity);
 assert.deepEqual(review.boundary?.references,['Опубликовать исходники']);
 assert.equal(review.ownerRequired,true);
 assert.equal(reviewTask(simple,'adaptive').question,undefined);
 assert.equal(reviewTask(simple,'adaptive').strategy,undefined);
 assert.equal(reviewTask(simple,'adaptive').ownerRequired,false);
 assert.deepEqual(reviewTask(request,'plain'),baseline);
});

test('NF05 recommendation, assumption and one open question isolate the intended change',()=>{
 const a=reviewTask(request,'plain'),b=reviewTask(request,'assumption'),c=reviewTask(request,'question');
 assert.deepEqual(b,{...a,assumption:request.tradeoff!.assumption});
 assert.deepEqual(c,{...b,question:request.tradeoff!.question});
 assert.equal(reviewTask(simple,'full').question,undefined);
 assert.equal(reviewTask({...simple,irreversible:true},'plain').ownerRequired,true);
});

test('NF05 rejecting every option or adding a constraint changes the draft without dispatch or approval',async t=>{
 const f=await m2Fixture(t),task=await f.ready();
 const bound={...request,taskId:task.id,taskRevision:task.revision};
 let calls=0;
 const decisions=createDecisions({store:f.store,runtime:{snapshot:async()=>({}),dispatch:async()=>{calls++;}}});
 for(const kind of ['product','clarification'] as const){
  const draft=reviewTask(bound,'question');
  const question=await decisions.create('p','owner',{kind,taskId:task.id,title:'Карта',body:draft.question,
   expiresInSeconds:120,expectedAuthorityEpoch:1,idempotencyKey:'create-'+kind});
  const answer='Нужна офлайн-карта сразу после запуска';
  const result=await decisions.respond('p',question.id,'owner',{expectedRevision:question.revision,
   expectedAuthorityEpoch:1,idempotencyKey:'reply-'+kind,...(kind==='product'?{response:'return'}:{response:'answer',answer})});
  const decided=reviewTask(bound,'question',{id:question.id,record:result.decision});
  assert.equal(decided.recommendation,null);
  assert.equal(decided.question,undefined);
  assert.equal(decided.ownerRequired,true);
  assert.equal(decided.revisionRequest,kind==='product'?'returned':answer);
  for(const other of [{...bound,projectId:'foreign'},{...bound,taskRevision:task.revision+1},{...bound,taskId:'other'}]){
   assert.throws(()=>reviewTask(other,'question',{id:question.id,record:result.decision}),/decision_scope/);
  }
  assert.throws(()=>reviewTask(bound,'question',{id:'other',record:result.decision}),/decision_scope/);
 }
 assert.equal(calls,0);
 assert.equal((await f.store.get('p',task.id))!.revision,task.revision);
});

test('NF06 targeted API change preserves a concurrent edit and rejects a stale or malformed proposal',()=>{
 const plan=reviewTask(request,'full').strategy!;
 const current=structuredClone(plan);
 current.steps[1].action='Сохранить кнопку и клавиатурный фокус';
 const updated=reviseStep(current,{id:'api',before:'Читать /v1/map',after:'Читать /v2/map'});
 assert.equal(updated.plan.steps[0].action,'Читать /v2/map');
 assert.deepEqual(updated.plan.steps[1],current.steps[1]);
 assert.equal(current.steps[0].action,'Читать /v1/map');
 assert.deepEqual(updated.change,{id:'api',before:'Читать /v1/map',after:'Читать /v2/map'});
 assert.throws(()=>reviseStep(current,{id:'api',before:'wrong',after:'bad'}),/stale/);
 assert.throws(()=>reviseStep(current,{id:'unknown',before:'x',after:'y'}),/stale/);
 assert.throws(()=>reviseStep({...current,steps:[current.steps[0],current.steps[0]]},updated.change),/invalid_plan/);
 assert.equal(reviewTask(simple,'full').strategy,undefined);
});

test('NF07 missing observations from a saved task never establish UI or human acceptance',async t=>{
 const f=await m2Fixture(t);
 const task=await f.ready('Menu',{acceptanceCriteria:['Unit check passes','Menu is visible']});
 const view=await readMethodologyEvidence(f.store,'p',task.id,task.revision);
 const report=claimTable(view);
 assert.deepEqual(report.map(r=>r.status),['missing','missing']);
 assert.ok(report.every(r=>r.reproduce===null));
 assert.equal(view.humanAcceptance,'not_observed');
});

test('NF07 a unit pass cannot certify the menu, a stale source or an unfinished operation',()=>{
 const receipt={runId:'r',operationId:'unit',route:'native_command_broker' as const,inputDigest:'d',environmentRevision:'env'};
 const view:Parameters<typeof claimTable>[0]={...scope,schemaVersion:'paos_methodology_evidence_v1',
  taskSpecRevision:'spec',sourceRevision:'src',coverage:'observed_history',humanAcceptance:'not_observed',
  releaseAcceptance:'not_evaluated',recovery:null,criteria:[
   {id:'AC-1',criterion:'Unit passes',technical:'passed',owner:'owner',human:'not_observed',receipt},
   {id:'AC-2',criterion:'Menu visible',technical:'missing',owner:'owner',human:'not_observed',receipt:null}]};
 const rows=claimTable(view);
 assert.deepEqual(rows.map(r=>r.status),['passed','missing']);
 assert.equal(rows[0].reproduce?.operationId,'unit');
 assert.equal(rows[0].reproduce?.sourceRevision,'src');
 assert.equal(rows[1].reproduce,null);
 const bound={...request,evidence:view,criteria:view.criteria.map(item=>item.criterion)};
 assert.deepEqual(reviewTask(bound,'full').claims,rows);
 for(const mismatch of [{...bound,taskRevision:3},{...bound,criteria:['Menu visible','Unit passes']},
                         {...bound,taskId:'different'},{...bound,projectId:'different'}]){
  assert.throws(()=>reviewTask(mismatch,'full'),/evidence_scope/);
 }
 for(const input of [{...view,sourceRevision:null},{...view,recovery:{state:'reconcile_required' as const,runId:'r',operationId:'unit'}},
  {...view,criteria:[{...view.criteria[0],receipt:null}]}]) assert.notEqual(claimTable(input)[0].status,'passed');
 assert.equal(claimTable({...view,criteria:[{...view.criteria[0],technical:'stale'}]})[0].status,'stale');
});

test('NF08 each ablation removes only the specified phase, with shared inputs and no auto-approval',()=>{
 const before=structuredClone(request);
 const full=reviewTask(request,'full');
 assert.deepEqual(reviewTask(request,'adaptive'),full);
 for(const phase of ['logic','meaning','strategy','synthesis'] as const){
  const variant=reviewTask(request,{omit:phase});
  const expected=structuredClone(full);
  if(phase==='logic')delete expected.boundary;
  if(phase==='meaning'){delete expected.question;delete expected.assumption;}
  if(phase==='strategy')delete expected.strategy;
  if(phase==='synthesis')delete expected.claims;
  assert.notDeepEqual(variant,full);
  assert.deepEqual(variant,expected);
  assert.equal(variant.ownerRequired,true);
 }
 assert.deepEqual(request,before);
 const plain=reviewTask(simple,'plain');
 assert.deepEqual(reviewTask(simple,'adaptive'),plain);
 assert.notDeepEqual(reviewTask(simple,'full'),plain);
});

test('NF08 dry run separates model claims from blinded human transfer and rejects paired data leaks',async()=>{
 const {studyBlock,scoreTransfer}=await import('./neural-flow-study.mts');
 const block=studyBlock(request,{id:'export',request:'Ускорить экспорт без раскрытия личных полей'});
 assert.equal(new Set(block.arms.map(row=>row.inputHash)).size,1);
 assert.equal(block.arms.length,7);
 assert.deepEqual(block.effects,{model:'insufficient_evidence',human:'not_observed'});
 assert.deepEqual(Object.keys(block.transfer).sort(),['id','request']);
 assert.throws(()=>studyBlock(request,{id:'new',request:request.request}),/transfer/);
 const correct=['supported','supported','supported','supported','supported','supported'] as const;
 const marks=[{judge:'a',marks:correct},{judge:'b',marks:correct}];
 assert.throws(()=>scoreTransfer(false,marks),/consent/);
 assert.throws(()=>scoreTransfer(true,[marks[0],marks[0]]),/independent/);
 assert.throws(()=>scoreTransfer(true,[marks[0],{judge:'b',marks:['missing']}]),/rubric/);
 assert.equal(scoreTransfer(true,marks).supported,6);
 const mixed=scoreTransfer(true,[marks[0],{judge:'b',marks:[...correct.slice(1),'wrong']}]);
 assert.deepEqual(mixed.disputed,['revisit']);
 assert.equal(mixed.supported,5);
});
