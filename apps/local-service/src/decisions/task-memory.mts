import {createHash} from 'node:crypto';
import type {LocalStore,Project,StoredEntity} from '../storage/local-store.mts';
import {recipeScopeHash} from '../execution-recipes/contract.mts';
import {inventoryScopeFingerprint} from '../project-inventory/scope.mts';
import {safePersistedText,isHiddenMessage} from '../redaction/persisted.mts';
import type {TaskMemory,MemoryMode} from '../../../../packages/contracts/sessions/task-snapshot.ts';

type Pin={taskId:string;taskRevision:number;authorityEpoch:number};
type Scope={project:Project;task:StoredEntity;taskSpecRevision:string};
type Entry={topic:string;kind:'note'|'decision';sourceId:string|null;sourceRevision:number|null;
  expiresAt:number|null;recordedAt:number};
const category='paos_task_memory_v1';
const maxEvents=256;
const digest=(value:unknown)=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
function fail(code:string):never {throw Object.assign(new Error(code),{code});}
const validId=(value:unknown):value is string=>typeof value==='string' &&
  /^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,199}$/.test(value) && safePersistedText(value)===value;

function entry(input:Record<string,unknown>,now:number):Entry {
  const {kind,topic,sourceId,sourceRevision,expiresAt,withdraw}=input;
  if((kind!=='note' && kind!=='decision') || !validId(topic))fail('MEMORY_INPUT_INVALID');
  const allowed=withdraw===true?['kind','topic','withdraw']:['kind','topic','sourceId','sourceRevision','expiresAt'];
  if(Object.keys(input).some(key=>!allowed.includes(key)))fail('MEMORY_INPUT_INVALID');
  if(withdraw===true)return {kind,topic,sourceId:null,sourceRevision:null,expiresAt:null,recordedAt:now};
  if(!validId(sourceId) || !Number.isSafeInteger(sourceRevision) || Number(sourceRevision)<1 ||
    (expiresAt!=null && (!Number.isSafeInteger(expiresAt) || Number(expiresAt)<=now)))fail('MEMORY_INPUT_INVALID');
  return {kind,topic,sourceId,sourceRevision:Number(sourceRevision),expiresAt:expiresAt==null?null:Number(expiresAt),recordedAt:now};
}

/** The journal holds pointers, never copies of decision or comment bodies. */
async function journal(store:LocalStore,{project,task,taskSpecRevision}:Scope){
  const id='nf-memory-'+digest([project.id,project.rootIdentity,project.authorityEpoch,task.id,taskSpecRevision]);
  const row=await store.get(project.id,id);
  if(!row)return {id,revision:0,entries:[] as Entry[]};
  const data=row.data;
  if(row.deleted || row.kind!=='settings' || row.projectId!==project.id || data.category!==category ||
     data.taskId!==task.id || data.taskSpecRevision!==taskSpecRevision || data.authorityEpoch!==project.authorityEpoch ||
     !Array.isArray(data.entries) || data.entries.length!==row.revision || data.entries.length>maxEvents)
    fail('MEMORY_JOURNAL_INVALID');
  const entries=data.entries.map((item:Entry)=>{
    if(!item || !Number.isSafeInteger(item.recordedAt))fail('MEMORY_JOURNAL_INVALID');
    const {kind,topic,sourceId,sourceRevision,expiresAt,recordedAt}=item;
    return entry(sourceId===null?{kind,topic,withdraw:true}:{kind,topic,sourceId,sourceRevision,expiresAt},recordedAt);
  });
  return {id,revision:row.revision,entries};
}

async function sourceTitle(store:LocalStore,scope:Scope,item:Entry){
  const {project,task,taskSpecRevision}=scope;
  if(!item.sourceId)return null;
  const row=await store.get(project.id,item.sourceId);
  if(!row || row.deleted || row.projectId!==project.id || row.id!==item.sourceId || row.revision!==item.sourceRevision)
    return null;
  const d=row.data;
  let title:unknown;
  if(item.kind==='note'){
    if(row.kind!=='comment' || row.parentId!==task.id || isHiddenMessage(row))return null;
    title=row.title;
  }else{
    if(row.kind!=='settings'||d.category!=='paos_decision'||d.kind!=='product'||d.source!=='local_owner'||
       d.projectId!==project.id || d.id!==row.id || d.taskId!==task.id || d.scopeHash!==taskSpecRevision ||
       d.authorityEpoch!==project.authorityEpoch || d.rootIdentity!==project.rootIdentity ||
       d.state!=='resolved'||d.delivery!=='not_applicable'||d.response!=='accept')return null;
    title=d.title;
  }
  if(typeof title!=='string'||!title.trim()||title.length>512||/[\r\n\0]/.test(title)||
     safePersistedText(title)!==title || /\[redacted\]/i.test(title))return null;
  return title;
}

async function pinned(store:LocalStore,p:string,pin:Pin):Promise<Scope>{
  const {task,project}=await store.runtimeFileScope(p,pin.taskId);
  if(!task || task.kind!=='task' || task.deleted || task.id!==pin.taskId || task.projectId!==p ||
     !project || project.id!==p || project.authorityEpoch!==pin.authorityEpoch || task.revision!==pin.taskRevision)
    fail('MEMORY_SCOPE_STALE');
  return {project,task,taskSpecRevision:recipeScopeHash(task.data)};
}

export function taskMemoryCommands(store:LocalStore,now:()=>number){
  return {
    async memoryHistory(p:string,pin:Pin){return (await journal(store,await pinned(store,p,pin))).entries;},
    async recordMemory(p:string,pin:Pin,expectedRevision:number,input:Record<string,unknown>){
      const change=entry(input,now());
      const scope=await pinned(store,p,pin),log=await journal(store,scope);
      if(expectedRevision!==log.revision)fail('MEMORY_REVISION_CONFLICT');
      // Keep a tombstone slot for each active reference, even when the journal is nearly full.
      const active=new Set<string>();
      for(const item of log.entries){
        const key=item.kind+':'+item.topic;
        if(item.sourceId)active.add(key);else active.delete(key);
      }
      const key=change.kind+':'+change.topic;
      if(change.sourceId)active.add(key);
      else if(!active.delete(key))fail('MEMORY_REFERENCE_MISSING');
      if(log.entries.length+1+active.size>maxEvents)fail('MEMORY_HISTORY_FULL');
      if(change.sourceId && !await sourceTitle(store,scope,change))fail('MEMORY_SOURCE_INVALID');
      const {generation}=await store.projectFreshness(p);
      const data={category,taskId:pin.taskId,taskSpecRevision:scope.taskSpecRevision,
        authorityEpoch:pin.authorityEpoch,entries:[...log.entries,change]};
      await store.write({projectId:p,actorId:'decision-service',expectedAuthorityEpoch:pin.authorityEpoch,
        idempotencyKey:'nf-memory-'+digest([log.id,expectedRevision,change]),
        methodologyDecisionScope:{taskId:pin.taskId,taskRevision:pin.taskRevision,generation,
          inventoryScope:inventoryScopeFingerprint(scope.project)},
        changes:[{expectedRevision,entity:{kind:'settings',id:log.id,data}}]});
      return {revision:expectedRevision+1};
    },
  };
}

/** Select the latest event before testing validity. An invalid successor must not revive a predecessor. */
export async function readTaskMemory(store:LocalStore,scope:Scope,mode:MemoryMode,now:()=>number){
  if(!['notes','decisions','both'].includes(mode))fail('MEMORY_INPUT_INVALID');
  const {revision,entries}=await journal(store,scope);
  const latest=new Map<string,Entry>();
  for(const item of entries)latest.set(item.kind+':'+item.topic,item);
  const {project}=scope;
  const projectRef=digest([project.id,project.rootIdentity,project.authorityEpoch]);
  const memory:TaskMemory={projectRef,mode,revision,notes:[],decisions:[]};
  let unavailable=false;
  for(const item of latest.values()){
    const {sourceId,sourceRevision,topic,kind,expiresAt}=item;
    if(!sourceId||!sourceRevision||mode!=='both'&&mode!==kind+'s')continue;
    if(expiresAt!==null && expiresAt<=now())continue;
    const title=await sourceTitle(store,scope,item);
    if(!title){unavailable=true;continue;}
    const ref={topic,sourceId,sourceRevision,title};
    if(kind==='note')memory.notes.push(ref);
    else memory.decisions.push({...ref,status:'accepted'});
  }
  return {memory,unavailable};
}
