import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import {writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {m2Fixture} from './m2-fixture.mts';
import {pinMethodologyCheck} from '../../apps/local-service/src/project-analysis/methodology-evidence.mts';
import * as trial from '../../apps/local-service/src/execution-recipes/quality-trial.mts';

test('NF17 an author claim or human decision cannot supply independent technical evidence',async t=>{
 const f=await m2Fixture(t);
 const task=await f.ready();
 const path=join(f.root,'fixture.txt');
 await writeFile(path,'menu v1');
 const pin=(profile='offline')=>pinMethodologyCheck(f.store,'p',task.id,'AC-1',['check','menu'],profile);
 const current=await pin();
 const run=(visible:string[],reopened:string[])=>trial.verifyMenu(current,['home'],()=>[visible,reopened]);
 const good=run(['home'],['home']);
 assert.equal(trial.evaluateReceipt(current,good,true,false).technical,'passed');
 for(const result of [run([],['home']),run(['home'],[]),run(['unknown'],['home']),run(['home','extra'],['home'])]){
  const row=trial.evaluateReceipt(current,result,true,true);
  assert.equal(row.technical,'failed');assert.equal(row.manual,true);assert.equal(row.falseCompletion,true);
 }
 const missing=trial.verifyMenu(current,['home'],()=>{throw Error('no display');});
 assert.equal(trial.evaluateReceipt(current,missing,true,true).technical,'unavailable');
 assert.equal(trial.evaluateReceipt(await pin('changed'),good,true,true).technical,'stale');
 await writeFile(path,'menu v2');
 assert.equal(trial.evaluateReceipt(await pin(),good,false,true).technical,'stale');
});

test('NF18 blind second pass may spoil a candidate but cannot replace a passing result',()=>{
 const good={id:'a',failures:[]},bad={id:'b',failures:['empty']};
 const plan=[bad,bad,good];
 const run=(mode:'none'|'blind'|'signal',limit:number)=>trial.correct(mode,limit,i=>plan[i]);
 assert.equal(run('none',3).history.length,1);
 assert.equal(run('blind',3).history.length,2);
 assert.equal(run('signal',3).stop,'no_new_signal');
 assert.equal(run('signal',1).stop,'limit');
 const safe=trial.correct('blind',2,i=>[good,bad][i]);
 assert.equal(safe.selected,'a');assert.equal(safe.spoiledAttempts,1);assert.equal(safe.calls,2);
 const fixed=trial.correct('signal',3,(i,signal)=>{
  if(i)assert.deepEqual(signal,['empty']);return i?good:bad;
 });
 assert.equal(fixed.selected,'a');assert.equal(fixed.rescued,true);assert.equal(fixed.calls,2);
 assert.equal(trial.correct('signal',2,()=>bad).selected,null);
 const interrupted=trial.correct('blind',3,i=>{if(i)throw Error('lost');return good;});
 assert.equal(interrupted.selected,'a');assert.equal(interrupted.calls,2);assert.equal(interrupted.stop,'unavailable');
 assert.equal(interrupted.history[1],null);
 assert.throws(()=>trial.correct('signal',0,()=>bad));
});

test('NF19 freeze tests and scope across arms, keep disputes until independently checked',()=>{
 const spec={task:'show valid entries',revision:'r2',testDigest:'suite1',budget:4,authorAnswer:'private'};
 for(const arm of ['none','author','fresh_same','fresh_other'] as const){
  const packet=trial.reviewPacket(spec,arm);
  assert.equal(packet?.revision,arm==='none'?undefined:'r2');
  if(packet){assert.ok(Object.isFrozen(packet));assert.equal(JSON.stringify(packet).includes('private'),false);
   assert.equal(packet.access,'read');assert.equal(packet.testDigest,'suite1');}
 }
 const findings=[{id:'empty',disputed:true},{id:'noise',disputed:false}];
 const pending=trial.scoreReview(['empty','unknown'],findings,{},true);
 assert.deepEqual(pending.disputed,['empty']);assert.equal(pending.recall,null);
 assert.deepEqual(pending.pending,['empty','noise','unknown']);assert.equal(pending.complete,false);
 const decisions={empty:'confirmed',noise:'rejected',unknown:'confirmed'} as const;
 const filtered=trial.scoreReview(['empty','unknown'],findings,decisions,true);
 assert.equal(filtered.complete,true);assert.equal(filtered.recall,.5);
 assert.deepEqual(filtered.missed,['unknown']);assert.deepEqual(filtered.visible,['empty']);
 assert.equal(trial.scoreReview(['empty','unknown'],findings,decisions,false).falseAlarms,1);
});

test('NF20 isolated processes separate discovery, selection and execution under shared rules',()=>{
 const file=fileURLToPath(new URL('./neural-flow-skill.fixture.mts',import.meta.url));
 const run=(arm:string,target:string)=>JSON.parse(execFileSync(process.execPath,[file,arm,target],{encoding:'utf8',timeout:10000}));
 const control=run('current','menu'),targeted=run('targeted','menu'),other=run('targeted','toolbar');
 assert.deepEqual(targeted.events,['discovered','selected','applied']);
 assert.deepEqual(other.events,['discovered']);assert.equal(other.extras,0);
 assert.equal(targeted.result,'failed');assert.equal(other.result,run('current','toolbar').result);
 assert.equal(control.result,'unavailable');
 for(const arm of ['irrelevant','general']){
  const row=run(arm,'menu');assert.equal(row.bytes,targeted.bytes);assert.equal(row.result,'unavailable');
  assert.deepEqual(row.rules,control.rules);
 }
 assert.deepEqual(targeted.rules,control.rules);
});
