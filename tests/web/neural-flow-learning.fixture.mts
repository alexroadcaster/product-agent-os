/** Produce only opaque synthetic observations for the Python plugin integration check. */
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {m2Fixture} from './m2-fixture.mts';
import {createDecisions} from '../../apps/local-service/src/decisions/service.mts';
import {createSessionHistory} from '../../apps/local-service/src/sessions/service.mts';
import {learningInput} from '../../apps/local-service/src/project-analysis/learning-input.mts';

const cleanup:(()=>Promise<void>)[]=[];
try{
 const f=await m2Fixture({after:fn=>cleanup.push(fn)});
 await writeFile(join(f.root,'map.txt'),'synthetic-source');
 const task=await f.ready('Map startup',{files:[{relativePath:'map.txt',plannedOperation:'read',actualOperation:null}]});
 const pin={taskId:task.id,taskRevision:task.revision,authorityEpoch:1};
 const local=createDecisions({store:f.store});
 await f.store.write({projectId:'p',actorId:'local-user',idempotencyKey:'notes',expectedAuthorityEpoch:1,
  changes:['fast','slow'].map(id=>({expectedRevision:0,entity:{kind:'comment',id,parentId:task.id,
   title:'Synthetic observation '+id,body:'example body'}}))});
 async function exportInput(){
  const snapshot=await createSessionHistory(f.store).taskSnapshot('p',{taskId:task.id,profileId:'test',memory:'both'});
  return learningInput(snapshot,'fixture-person');
 }
 await local.recordMemory('p',pin,0,{kind:'note',topic:'measurement',sourceId:'fast',sourceRevision:1});
 const single=await exportInput();
 await local.recordMemory('p',pin,1,{kind:'note',topic:'duplicate',sourceId:'fast',sourceRevision:1});
 const repeated=await exportInput();
 await local.recordMemory('p',pin,2,{kind:'note',topic:'exception',sourceId:'slow',sourceRevision:1});
 const conflict=await exportInput();
 await local.recordMemory('p',pin,3,{kind:'note',topic:'measurement',withdraw:true});
 await local.recordMemory('p',pin,4,{kind:'note',topic:'duplicate',withdraw:true});
 console.log(JSON.stringify({single,repeated,conflict,withdrawn:await exportInput()}));
}finally{
 for(const fn of cleanup.reverse())await fn();
}
